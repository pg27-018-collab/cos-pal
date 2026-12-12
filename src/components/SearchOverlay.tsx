'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatINR, safeJsonParse } from '@/lib/format';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchResult {
  id: string;
  name: string;
  slug: string;
  price: number;
  discountPrice: number | null;
  imagesJson: string;
  brand: { name: string };
}

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setResults((data.products || []).slice(0, 6));
        }
      } finally {
        setLoading(false);
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [query, isSearchOpen]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-zinc-950/90 backdrop-blur-xl text-[#F5F2EB] p-6 sm:p-12 overflow-y-auto"
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-5 h-5 text-[#B4A7D6]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search coats, sneakers, smart watches, or brands..."
                  className="w-full bg-transparent text-xl sm:text-2xl font-light focus:outline-none placeholder:text-zinc-500"
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-4">
                {loading ? 'Searching COS PAL Archive...' : query ? `Results for "${query}"` : 'Trending Searches'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {results.map((item) => {
                  const imgs = safeJsonParse<string[]>(item.imagesJson, []);
                  return (
                    <Link
                      key={item.id}
                      href={`/product/${item.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="group flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                      <img
                        src={imgs[0]}
                        alt={item.name}
                        className="w-14 h-16 object-cover rounded-xl bg-zinc-800 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-wider text-[#B4A7D6]">{item.brand.name}</p>
                        <p className="text-sm font-medium truncate group-hover:underline">{item.name}</p>
                        <p className="text-xs text-zinc-300 mt-0.5">
                          {formatINR(item.discountPrice ?? item.price)}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
