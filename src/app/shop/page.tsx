'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard, { ProductCardData } from '@/components/ProductCard';
import { SlidersHorizontal, Search, X } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
}
interface Brand {
  id: string;
  name: string;
  slug: string;
}

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [collection, setCollection] = useState(searchParams.get('collection') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'featured');
  const [maxPrice, setMaxPrice] = useState(75000);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setCategory(searchParams.get('category') || '');
    setCollection(searchParams.get('collection') || '');
    setSort(searchParams.get('sort') || 'featured');
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (category) params.set('category', category);
      if (brand) params.set('brand', brand);
      if (collection) params.set('collection', collection);
      if (sort) params.set('sort', sort);
      params.set('maxPrice', String(maxPrice));

      try {
        const res = await fetch(`/api/products?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setProducts(data.products || []);
          setCategories(data.categories || []);
          setBrands(data.brands || []);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, category, brand, collection, sort, maxPrice]);

  const clearAll = () => {
    setSearch('');
    setCategory('');
    setBrand('');
    setCollection('');
    setSort('featured');
    setMaxPrice(75000);
  };

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">COS PAL Archive</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 mt-2">
            {collection || categories.find((c) => c.slug === category)?.name || 'All Collections'}
          </h1>
          <p className="text-sm text-zinc-600 mt-2">{products.length} curated pieces available</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by keyword..."
              className="pl-10 pr-4 py-2.5 rounded-full bg-white border border-zinc-200 text-sm focus:outline-none focus:border-zinc-950 w-56"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2.5 rounded-full bg-white border border-zinc-200 text-sm focus:outline-none focus:border-zinc-950"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2.5 rounded-full bg-zinc-950 text-[#F5F2EB] text-xs uppercase tracking-[0.14em] font-medium flex items-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>
        </div>
      </div>

      {/* Quick Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-4 border-b border-zinc-200">
        <button
          onClick={() => setCategory('')}
          className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
            category === '' ? 'bg-zinc-950 text-white' : 'bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400'
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.slug)}
            className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
              category === c.slug ? 'bg-zinc-950 text-white' : 'bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Expandable Filters */}
      {showFilters && (
        <div className="my-6 p-6 rounded-3xl bg-white/80 backdrop-blur-md border border-zinc-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">
              Brand
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm"
            >
              <option value="">All Brands</option>
              {brands.map((b) => (
                <option key={b.id} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">
              Max Price: ₹{maxPrice.toLocaleString('en-IN')}
            </label>
            <input
              type="range"
              min={2000}
              max={75000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-zinc-950 mt-2 cursor-pointer"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={clearAll}
              className="w-full py-2.5 rounded-xl border border-zinc-300 text-xs uppercase tracking-wider font-semibold hover:bg-zinc-100 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-[420px] rounded-3xl bg-zinc-200/60 animate-pulse" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-zinc-500 text-lg">No pieces match your current filters.</p>
          <button
            onClick={clearAll}
            className="mt-4 px-6 py-3 rounded-full bg-zinc-950 text-[#F5F2EB] text-xs uppercase tracking-wider cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-zinc-500">Loading COS PAL Archive...</div>}>
      <ShopContent />
    </Suspense>
  );
}
