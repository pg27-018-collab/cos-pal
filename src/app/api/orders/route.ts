import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    where: session.role === 'ADMIN' ? {} : { userId: session.userId },
    include: { items: true, payment: true },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ orders });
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
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) {
        return NextResponse.json({ error: `Product not found: ${item.productName}` }, { status: 404 });
      }
      const unitPrice = product.discountPrice ?? product.price;
      const qty = Math.max(1, Number(item.quantity));
      subtotal += unitPrice * qty;
      const imgs = JSON.parse(product.imagesJson) as string[];
      verifiedItems.push({
        productId: product.id,
        productName: product.name,
        productImage: imgs[0] || '',
        size: item.size || 'M',
        color: item.color || 'Charcoal Black',
        quantity: qty,
        unitPrice,
      });
    }

    let discountAmount = 0;
    let appliedCoupon: string | null = null;
    if (couponCode) {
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
    }

    const shippingCost = shippingMethod === 'express' ? 499 : subtotal >= 5000 ? 0 : 199;
    const totalAmount = Math.max(0, subtotal - discountAmount + shippingCost);
    const orderNumber = `CP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const transactionId = `TXN-SANDBOX-${Date.now().toString().slice(-6)}`;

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
        trackingNumber: `COSPAL-TRK-${Math.floor(100000 + Math.random() * 900000)}`,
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

    // Decrement product stock
    for (const item of verifiedItems) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return NextResponse.json({ order, transactionId }, { status: 201 });
  } catch (error) {
    console.error('Order POST error:', error);
    return NextResponse.json({ error: 'Failed to place sandbox order' }, { status: 500 });
  }
}
