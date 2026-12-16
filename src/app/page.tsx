import { prisma } from '@/lib/prisma';
import HomeClient from '@/components/HomeClient';
import { FALLBACK_PRODUCTS } from '@/lib/fallbackProducts';

export default async function HomePage() {
  let allProducts = FALLBACK_PRODUCTS as unknown as Parameters<typeof HomeClient>[0]['allProducts'];

  try {
    const dbProducts = await prisma.product.findMany({
      include: { brand: true, category: true },
      orderBy: { createdAt: 'desc' },
      take: 24,
    });
    if (dbProducts.length > 0) {
      allProducts = dbProducts;
    }
  } catch (err) {
    console.warn('HomePage DB fallback:', err);
  }

  const trendingProducts = allProducts.slice(0, 8);
  const newArrivals = allProducts.slice(0, 8);

  return (
    <HomeClient
      trendingProducts={trendingProducts}
      newArrivals={newArrivals}
      allProducts={allProducts}
    />
  );
}
