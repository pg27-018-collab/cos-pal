'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useStore } from '@/context/StoreContext';
import { formatINR, getDiscountPercent, safeJsonParse } from '@/lib/format';
import ProductCard, { ProductCardData } from '@/components/ProductCard';
import type { ModelType } from '@/components/three/Product3DViewer';
import { Heart, ShoppingBag, Star, Truck, RotateCcw, Box, Image as ImageIcon, Ruler, X } from 'lucide-react';

const Product3DViewer = dynamic(() => import('@/components/three/Product3DViewer'), {
  ssr: false,
  loading: () => <div className="w-full h-[460px] rounded-3xl bg-[#EAE4DC] animate-pulse" />,
});

interface Review {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
}

interface ProductDetail extends ProductCardData {
  description: string;
  material: string;
  specsJson: string;
  stock: number;
  reviewCount: number;
  modelType?: string | null;
  reviews: Review[];
}

function ProductDetailContent() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { addToCart, wishlistIds, toggleWishlist, showToast } = useStore();

  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [related, setRelated] = useState<ProductCardData[]>([]);
  const [loading, setLoading] = useState(true);

  const [viewMode, setViewMode] = useState<'image' | '3d'>('image');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState({ name: 'Charcoal Black', hex: '#18181B' });
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Review form
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data.product);
          setRelated(data.related || []);
          const sizes = safeJsonParse<string[]>(data.product.sizesJson, ['M']);
          const colors = safeJsonParse<{ name: string; hex: string }[]>(data.product.colorsJson, []);
          setSelectedSize(sizes[0] || 'M');
          if (colors[0]) setSelectedColor(colors[0]);
        }
      } finally {
        setLoading(false);
      }
    };
    if (slug) load();
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="h-[540px] rounded-3xl bg-zinc-200 animate-pulse" />
        <div className="space-y-4">
          <div className="h-8 w-1/3 bg-zinc-200 rounded animate-pulse" />
          <div className="h-12 w-3/4 bg-zinc-200 rounded animate-pulse" />
          <div className="h-32 w-full bg-zinc-200 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-36 pb-24 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <button onClick={() => router.push('/shop')} className="mt-4 px-6 py-3 rounded-full bg-zinc-950 text-white text-xs uppercase cursor-pointer">
          Back to Shop
        </button>
      </div>
    );
  }

  const images = safeJsonParse<string[]>(product.imagesJson, []);
  const colors = safeJsonParse<{ name: string; hex: string }[]>(product.colorsJson, []);
  const sizes = safeJsonParse<string[]>(product.sizesJson, ['M']);
  const specs = safeJsonParse<Record<string, string>>(product.specsJson, {});
  const finalPrice = product.discountPrice ?? product.price;
  const discountPct = getDiscountPercent(product.price, product.discountPrice);
  const isWishlisted = wishlistIds.includes(product.id);

  const handleAdd = (goCheckout = false) => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand.name,
      image: images[0] || '',
      price: finalPrice,
      size: selectedSize,
      color: selectedColor.name,
      quantity: 1,
    });
    if (goCheckout) router.push('/checkout');
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          authorName: revName,
          rating: revRating,
          title: revTitle,
          comment: revComment,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setProduct((prev) => (prev ? { ...prev, reviews: [data.review, ...prev.reviews] } : prev));
        setRevName('');
        setRevTitle('');
        setRevComment('');
        showToast('Thank you for your review');
      }
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Image or 3D Viewer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl overflow-hidden bg-[#EAE4DC] aspect-[4/5] sm:aspect-[5/4]">
            {viewMode === '3d' && product.has3DModel ? (
              <Product3DViewer
                modelType={(product.modelType as ModelType) || 'jacket'}
                colorHex={selectedColor.hex}
                showHotspots={true}
              />
            ) : (
              <img
                src={images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            )}

            {product.has3DModel && (
              <div className="absolute top-4 right-4 flex gap-2 bg-white/85 backdrop-blur-md p-1 rounded-full border border-zinc-200 shadow-sm">
                <button
                  onClick={() => setViewMode('image')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'image' ? 'bg-zinc-950 text-white' : 'text-zinc-700'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" /> Photo
                </button>
                <button
                  onClick={() => setViewMode('3d')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                    viewMode === '3d' ? 'bg-zinc-950 text-white' : 'text-zinc-700'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" /> 3D View
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 font-semibold">
              {product.brand.name} • {product.category?.name}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 mt-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 text-sm font-medium">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-zinc-400">({product.reviews.length} reviews)</span>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium">
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-zinc-950">{formatINR(finalPrice)}</span>
            {product.discountPrice && (
              <>
                <span className="text-lg text-zinc-400 line-through">{formatINR(product.price)}</span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#B4A7D6]/40 text-zinc-950">
                  Save {discountPct}%
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-zinc-600 leading-relaxed">{product.description}</p>

          {/* Color Selection */}
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-2.5">
              Colour: <span className="text-zinc-950">{selectedColor.name}</span>
            </p>
            <div className="flex items-center gap-3">
              {colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={`w-9 h-9 rounded-full border-2 cursor-pointer transition-transform ${
                    selectedColor.name === c.name ? 'border-zinc-950 scale-110' : 'border-zinc-200'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                Size: <span className="text-zinc-950">{selectedSize}</span>
              </p>
              <button
                onClick={() => setShowSizeGuide(true)}
                className="text-xs text-zinc-600 hover:text-zinc-950 underline flex items-center gap-1 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" /> Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    selectedSize === s
                      ? 'bg-zinc-950 text-[#F5F2EB] border-zinc-950'
                      : 'bg-white border-zinc-300 text-zinc-800 hover:border-zinc-950'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => handleAdd(false)}
              disabled={product.stock <= 0}
              className="flex-1 py-4 rounded-full bg-zinc-950 text-[#F5F2EB] text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-50"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag
            </button>
            <button
              onClick={() => handleAdd(true)}
              disabled={product.stock <= 0}
              className="px-6 py-4 rounded-full bg-[#2563EB] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              Buy Now
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className="w-12 h-12 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-zinc-800'}`} />
            </button>
          </div>

          {/* Delivery & Material */}
          <div className="pt-4 border-t border-zinc-200 space-y-3 text-xs text-zinc-600">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-zinc-950" />
              <span>Complimentary express delivery across India in 2–4 business days.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-zinc-950" />
              <span>14-day effortless returns &amp; size exchanges.</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#EAE4DC]/60 mt-3 space-y-1.5">
              <p className="font-semibold text-zinc-950 uppercase tracking-wider text-[11px]">Material &amp; Specs</p>
              <p><span className="font-medium text-zinc-800">Material:</span> {product.material}</p>
              {Object.entries(specs).map(([k, v]) => (
                <p key={k}><span className="font-medium text-zinc-800">{k}:</span> {v}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-24 pt-16 border-t border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-bold text-zinc-950">Client Reviews</h2>
          <p className="text-sm text-zinc-600 mt-1">Share your experience with the {product.name}.</p>

          <form onSubmit={handleReviewSubmit} className="mt-6 space-y-4 p-6 rounded-3xl bg-white/70 border border-zinc-200">
            <input
              type="text"
              required
              value={revName}
              onChange={(e) => setRevName(e.target.value)}
              placeholder="Your Name"
              className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm bg-white"
            />
            <select
              value={revRating}
              onChange={(e) => setRevRating(Number(e.target.value))}
              className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm bg-white"
            >
              <option value={5}>5 Stars — Exceptional</option>
              <option value={4}>4 Stars — Very Good</option>
              <option value={3}>3 Stars — Good</option>
              <option value={2}>2 Stars — Fair</option>
              <option value={1}>1 Star — Poor</option>
            </select>
            <input
              type="text"
              required
              value={revTitle}
              onChange={(e) => setRevTitle(e.target.value)}
              placeholder="Review Headline"
              className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm bg-white"
            />
            <textarea
              required
              rows={3}
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder="Write your review..."
              className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm bg-white"
            />
            <button
              type="submit"
              disabled={submittingReview}
              className="w-full py-3 rounded-full bg-zinc-950 text-white text-xs uppercase tracking-wider font-semibold cursor-pointer"
            >
              {submittingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {product.reviews.length === 0 ? (
            <p className="text-zinc-500 text-sm">No reviews yet. Be the first to review this piece.</p>
          ) : (
            product.reviews.map((r) => (
              <div key={r.id} className="p-6 rounded-3xl bg-white/60 border border-zinc-200/80">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm text-zinc-950">{r.authorName}</p>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="font-medium text-sm text-zinc-900 mt-2">{r.title}</p>
                <p className="text-sm text-zinc-600 mt-1">{r.comment}</p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-24 pt-16 border-t border-zinc-200">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 mb-8">Complete The Look</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F5F2EB] rounded-3xl max-w-md w-full p-6 border border-zinc-200 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">COS PAL Size Guide</h3>
              <button onClick={() => setShowSizeGuide(false)} className="p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-300 text-zinc-500 uppercase">
                  <th className="py-2">Size</th>
                  <th className="py-2">Chest (in)</th>
                  <th className="py-2">Waist (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                <tr><td className="py-2 font-semibold">XS</td><td>34–36</td><td>28–30</td></tr>
                <tr><td className="py-2 font-semibold">S</td><td>36–38</td><td>30–32</td></tr>
                <tr><td className="py-2 font-semibold">M</td><td>38–40</td><td>32–34</td></tr>
                <tr><td className="py-2 font-semibold">L</td><td>40–42</td><td>34–36</td></tr>
                <tr><td className="py-2 font-semibold">XL</td><td>42–44</td><td>36–38</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="pt-36 text-center text-zinc-500">Loading piece...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
