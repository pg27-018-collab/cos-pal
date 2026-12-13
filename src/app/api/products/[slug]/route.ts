import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { FALLBACK_PRODUCTS } from '@/lib/fallbackProducts';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  try {
    const product = await prisma.product.findFirst({
      where: { OR: [{ slug }, { id: slug }] },
      include: {
        category: true,
        brand: true,
        reviews: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (product) {
      const related = await prisma.product.findMany({
        where: {
          categoryId: product.categoryId,
          id: { not: product.id },
        },
        include: { category: true, brand: true },
        take: 4,
      });

      return NextResponse.json({ product, related });
    }
  } catch (error) {
    console.warn('Prisma fallback activated in /api/products/[slug]:', error);
  }

  const fbProduct = FALLBACK_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
  if (!fbProduct) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  const fbRelated = FALLBACK_PRODUCTS.filter((p) => p.id !== fbProduct.id).slice(0, 4);
  return NextResponse.json({ product: { ...fbProduct, reviews: [] }, related: fbRelated });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { slug } = await context.params;
    const body = await req.json();

    const product = await prisma.product.update({
      where: { id: slug },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.price !== undefined && { price: Number(body.price) }),
        ...(body.discountPrice !== undefined && { discountPrice: body.discountPrice ? Number(body.discountPrice) : null }),
        ...(body.stock !== undefined && { stock: Number(body.stock) }),
        ...(body.description !== undefined && { description: body.description }),
      },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error('Product PATCH error:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { slug } = await context.params;
    await prisma.product.delete({ where: { id: slug } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Product DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
