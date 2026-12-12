'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatINR, getDiscountPercent, safeJsonParse } from '@/lib/format';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export interface ProductCardData {
  id: string;
  name: string;
  slug: string;
  price: number;
  discountPrice?: number | null;
  imagesJson: string;
  colorsJson: string;
  sizesJson: string;
  rating: number;
  has3DModel?: boolean;
  brand: { name: string };
  category?: { name: string; slug: string };
}

export default function ProductCard({ product }: { product: ProductCardData }) {
  const { addToCart, wishlistIds, toggleWishlist } = useStore();
  const images = safeJsonParse<string[]>(product.imagesJson, []);
  const colors = safeJsonParse<{ name: string; hex: string }[]>(product.colorsJson, []);
  const sizes = safeJsonParse<string[]>(product.sizesJson, ['M']);
  const [selectedColor, setSelectedColor] = useState(colors[0]?.name || 'Charcoal Black');

  const isWishlisted = wishlistIds.includes(product.id);
  const discountPct = getDiscountPercent(product.price, product.discountPrice);
  const finalPrice = product.discountPrice ?? product.price;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand.name,
      image: images[0] || '',
      price: finalPrice,
      size: sizes[0] || 'M',
      color: selectedColor,
      quantity: 1,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const activeColorObj = colors.find((c) => c.name === selectedColor) || colors[0];

  return (
    <motion.div
      whileHover={{ y: -8, rotateX: 3, rotateY: -3, scale: 1.01 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{ transformPerspective: 1000 }}
      className="group relative flex flex-col bg-white/60 backdrop-blur-sm rounded-3xl overflow-hidden border border-zinc-200/70 hover:border-zinc-400/60 transition-colors shadow-sm hover:shadow-2xl"
    >
      <Link href={`/product/${product.slug}`} className="relative aspect-[3/4] overflow-hidden bg-[#EAE4DC]">
        <img
          src={images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {activeColorObj && (
          <div
            className="absolute inset-0 pointer-events-none mix-blend-color opacity-20 transition-colors duration-300"
            style={{ backgroundColor: activeColorObj.hex }}
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
          {discountPct > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-zinc-950 text-[#F5F2EB] text-[10px] font-semibold tracking-wider uppercase">
              -{discountPct}%
            </span>
          )}
          {product.has3DModel && (
            <span className="px-2.5 py-1 rounded-full bg-[#B4A7D6]/90 text-zinc-950 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md">
              3D
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-zinc-900 hover:scale-110 transition-transform cursor-pointer shadow-sm"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-3.5 bottom-3.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={handleQuickAdd}
            className="w-full py-2.5 rounded-full bg-zinc-950/90 backdrop-blur-md text-[#F5F2EB] text-xs uppercase tracking-[0.14em] font-medium flex items-center justify-center gap-2 hover:bg-zinc-900 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Quick Add
          </button>
        </div>
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 font-medium">
              {product.brand.name}
            </p>
            <div className="flex items-center gap-1 text-xs text-zinc-700">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
          </div>

          <Link href={`/product/${product.slug}`}>
            <h3 className="text-sm sm:text-base font-medium text-zinc-950 mt-1 line-clamp-1 group-hover:underline">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-semibold text-zinc-950">
              {formatINR(finalPrice)}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-zinc-400 line-through">
                {formatINR(product.price)}
              </span>
            )}
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5">
            {colors.slice(0, 3).map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedColor(c.name);
                }}
                title={c.name}
                className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition-transform ${
                  selectedColor === c.name ? 'border-zinc-950 scale-125' : 'border-zinc-300'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
