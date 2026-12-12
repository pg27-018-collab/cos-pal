import { prisma } from '@/lib/prisma';
import HomeClient from '@/components/HomeClient';

export default async function HomePage() {
  const [trendingProducts, newArrivals, allProducts] = await Promise.all([
    prisma.product.findMany({
      where: { trending: true },
      include: { brand: true, category: true },
      take: 8,
    }),
    prisma.product.findMany({
      where: { newArrival: true },
      include: { brand: true, category: true },
      take: 8,
    }),
    prisma.product.findMany({
      include: { brand: true, category: true },
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  return (
    <HomeClient
      trendingProducts={trendingProducts}
      newArrivals={newArrivals}
      allProducts={allProducts}
    />
  );
}
