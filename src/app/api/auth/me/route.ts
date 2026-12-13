import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ user: null });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        addresses: true,
        orders: {
          include: { items: true },
          orderBy: { createdAt: 'desc' },
        },
        wishlist: {
          include: {
            product: {
              include: { category: true, brand: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (user) {
      return NextResponse.json({ user });
    }
  } catch (err) {
    console.warn('Serverless fallback in /api/auth/me:', err);
  }

  return NextResponse.json({
    user: {
      id: session.userId,
      name: session.name,
      email: session.email,
      role: session.role,
      addresses: [],
      orders: [],
      wishlist: [],
    },
  });
}
