import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { FALLBACK_PRODUCTS } from '@/lib/fallbackProducts';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const orders = await prisma.order.findMany({
      where: session.role === 'ADMIN' ? {} : { userId: session.userId },
      include: { items: true, payment: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ orders });
  } catch {
    return NextResponse.json({ orders: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const body = await req.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items,
      couponCode,
      shippingMethod,
      paymentMethod,
    } = body;

    if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !items?.length) {
      return NextResponse.json({ error: 'Missing required checkout fields.' }, { status: 400 });
    }

    let subtotal = 0;
    const verifiedItems: {
      productId: string;
      productName: string;
      productImage: string;
      size: string;
      color: string;
      quantity: number;
      unitPrice: number;
    }[] = [];

    for (const item of items) {
      let unitPrice = Number(item.price || 0);
      let productName = item.name || 'COS PAL Piece';
      let productImage = item.image || '';

      try {
        const dbProduct = await prisma.product.findUnique({ where: { id: item.productId } });
        if (dbProduct) {
          unitPrice = dbProduct.discountPrice ?? dbProduct.price;
          productName = dbProduct.name;
          const imgs = JSON.parse(dbProduct.imagesJson) as string[];
          productImage = imgs[0] || productImage;
        } else {
          const fb = FALLBACK_PRODUCTS.find((p) => p.id === item.productId || p.slug === item.slug);
          if (fb) {
            unitPrice = fb.discountPrice ?? fb.price;
            productName = fb.name;
          }
        }
      } catch {
        // Use cart item price if DB is unavailable
      }

      const qty = Math.max(1, Number(item.quantity || 1));
      subtotal += unitPrice * qty;
      verifiedItems.push({
        productId: String(item.productId),
        productName,
        productImage,
        size: item.size || 'M',
        color: item.color || 'Original',
        quantity: qty,
        unitPrice,
      });
    }

    let discountAmount = 0;
    let appliedCoupon: string | null = null;
    if (couponCode) {
      try {
        const coupon = await prisma.coupon.findUnique({
          where: { code: couponCode.toUpperCase().trim() },
        });
        if (coupon && coupon.active && subtotal >= coupon.minOrderAmount) {
          appliedCoupon = coupon.code;
          if (coupon.discountType === 'PERCENT') {
            discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
            if (coupon.maxDiscount) discountAmount = Math.min(discountAmount, coupon.maxDiscount);
          } else {
            discountAmount = coupon.discountValue;
          }
        }
      } catch {
        if (couponCode.toUpperCase().trim() === 'COSPAL10') {
          appliedCoupon = 'COSPAL10';
          discountAmount = Math.round(subtotal * 0.1);
        }
      }
    }

    const shippingCost = shippingMethod === 'express' ? 499 : subtotal >= 5000 ? 0 : 199;
    const totalAmount = Math.max(0, subtotal - discountAmount + shippingCost);
    const orderNumber = `CP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const trackingNumber = `COSPAL-TRK-${Math.floor(100000 + Math.random() * 900000)}`;
    const transactionId = `TXN-SANDBOX-${Date.now().toString().slice(-6)}`;

    let createdOrder: Record<string, unknown> = {
      orderNumber,
      trackingNumber,
      totalAmount,
      status: 'CONFIRMED',
      items: verifiedItems,
    };

    try {
      const order = await prisma.order.create({
        data: {
          orderNumber,
          userId: session?.userId || null,
          customerName,
          customerEmail,
          customerPhone,
          status: 'CONFIRMED',
          subtotal,
          discountAmount,
          shippingCost,
          totalAmount,
          couponCode: appliedCoupon,
          paymentMethod: `${paymentMethod || 'Card'} (Sandbox)`,
          paymentStatus: 'SANDBOX_PAID',
          trackingNumber,
          shippingAddressJson: JSON.stringify(shippingAddress),
          items: { create: verifiedItems },
        },
        include: { items: true },
      });

      await prisma.payment.create({
        data: {
          orderId: order.id,
          method: `${paymentMethod || 'Card'} (Sandbox)`,
          amount: totalAmount,
          status: 'SANDBOX_PAID',
          transactionId,
        },
      });
      createdOrder = order;
    } catch (dbErr) {
      console.warn('Serverless read-only DB fallback in /api/orders:', dbErr);
    }

    return NextResponse.json({ order: createdOrder, transactionId }, { status: 201 });
  } catch (error) {
    console.error('Order POST error:', error);
    return NextResponse.json({ error: 'Failed to place sandbox order' }, { status: 500 });
  }
}
