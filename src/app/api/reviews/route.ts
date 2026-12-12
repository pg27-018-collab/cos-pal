import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const { productId, authorName, rating, title, comment } = await req.json();

    if (!productId || !rating || !title || !comment) {
      return NextResponse.json({ error: 'All review fields are required.' }, { status: 400 });
    }

    const review = await prisma.review.create({
      data: {
        productId,
        userId: session?.userId || null,
        authorName: authorName || session?.name || 'Verified Buyer',
        rating: Math.min(5, Math.max(1, Number(rating))),
        title,
        comment,
        verified: true,
      },
    });

    const stats = await prisma.review.aggregate({
      where: { productId },
      _avg: { rating: true },
      _count: true,
    });

    await prisma.product.update({
      where: { id: productId },
      data: {
        rating: Number((stats._avg.rating || 5).toFixed(1)),
        reviewCount: stats._count,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error('Review POST error:', error);
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}
