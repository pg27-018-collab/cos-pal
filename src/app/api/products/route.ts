import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { FALLBACK_BRANDS, FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from '@/lib/fallbackProducts';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search')?.trim() || '';
  const category = searchParams.get('category')?.trim() || '';
  const brand = searchParams.get('brand')?.trim() || '';
  const collection = searchParams.get('collection')?.trim() || '';
  const sort = searchParams.get('sort') || 'featured';
  const featured = searchParams.get('featured') === 'true';
  const trending = searchParams.get('trending') === 'true';
  const newArrival = searchParams.get('newArrival') === 'true';
  const minPrice = Number(searchParams.get('minPrice') || 0);
  const maxPrice = Number(searchParams.get('maxPrice') || 999999);
  const color = searchParams.get('color')?.trim() || '';
  const size = searchParams.get('size')?.trim() || '';

  try {
    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
        { material: { contains: search } },
      ];
    }
    if (category) where.category = { slug: category };
    if (brand) where.brand = { slug: brand };
    if (collection) where.collectionTag = collection;
    if (featured) where.featured = true;
    if (trending) where.trending = true;
    if (newArrival) where.newArrival = true;

    where.price = { gte: minPrice, lte: maxPrice };

    let orderBy: Record<string, string> = { createdAt: 'desc' };
    if (sort === 'price_asc') orderBy = { price: 'asc' };
    else if (sort === 'price_desc') orderBy = { price: 'desc' };
    else if (sort === 'rating') orderBy = { rating: 'desc' };

    let products = await prisma.product.findMany({
      where,
      include: { category: true, brand: true },
      orderBy,
    });

    if (color) {
      products = products.filter((p) => p.colorsJson.toLowerCase().includes(color.toLowerCase()));
    }
    if (size) {
      products = products.filter((p) => p.sizesJson.toLowerCase().includes(size.toLowerCase()));
    }

    const categories = await prisma.category.findMany();
    const brands = await prisma.brand.findMany();

    if (products.length > 0 || categories.length > 0) {
      return NextResponse.json({ products, categories, brands });
    }
  } catch (error) {
    console.warn('Prisma fallback activated in /api/products:', error);
  }

  // Fallback for serverless environments without SQLite
  let filtered = [...FALLBACK_PRODUCTS];
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
  }
  if (category) filtered = filtered.filter((p) => p.category.slug === category);
  if (brand) filtered = filtered.filter((p) => p.brand.slug === brand);
  if (collection) filtered = filtered.filter((p) => p.collectionTag === collection);
  if (featured) filtered = filtered.filter((p) => p.featured);
  if (trending) filtered = filtered.filter((p) => p.trending);
  if (newArrival) filtered = filtered.filter((p) => p.newArrival);
  filtered = filtered.filter((p) => p.price >= minPrice && p.price <= maxPrice);

  if (sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  return NextResponse.json({
    products: filtered,
    categories: FALLBACK_CATEGORIES,
    brands: FALLBACK_BRANDS,
  });
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await req.json();
    const slug =
      body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      Date.now().toString().slice(-4);

    const product = await prisma.product.create({
      data: {
        name: body.name,
        slug,
        description: body.description || 'Crafted for the modern COS PAL wardrobe.',
        price: Number(body.price),
        discountPrice: body.discountPrice ? Number(body.discountPrice) : null,
        categoryId: body.categoryId,
        brandId: body.brandId,
        imagesJson: JSON.stringify(
          body.images || [
            body.image ||
              'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
          ]
        ),
        colorsJson: JSON.stringify(
          body.colors || [
            { name: 'Charcoal Black', hex: '#18181B' },
            { name: 'Warm Off-White', hex: '#F5F2EB' },
          ]
        ),
        sizesJson: JSON.stringify(body.sizes || ['S', 'M', 'L', 'XL']),
        material: body.material || '100% Organic Cotton',
        specsJson: JSON.stringify({ Fit: 'Editorial', Origin: 'COS PAL Atelier' }),
        collectionTag: body.collectionTag || 'Minimal Essentials',
        stock: Number(body.stock ?? 20),
        featured: Boolean(body.featured),
        trending: Boolean(body.trending),
        newArrival: Boolean(body.newArrival ?? true),
      },
      include: { category: true, brand: true },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error('Product POST error:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
