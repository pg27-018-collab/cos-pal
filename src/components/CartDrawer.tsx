'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer() {
  const { cart, subtotal, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart } = useStore();
  const freeShippingThreshold = 5000;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#F5F2EB] text-zinc-950 z-[65] shadow-2xl flex flex-col border-l border-zinc-200"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-zinc-950" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-950">
                  Your Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-zinc-200/70 transition-colors cursor-pointer"
                aria-label="Close bag"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-3 bg-[#EAE4DC]/70 border-b border-zinc-200 text-xs text-zinc-700">
              {remaining > 0 ? (
                <p>
                  Add <span className="font-semibold text-zinc-950">{formatINR(remaining)}</span> more for complimentary express shipping.
                </p>
              ) : (
                <p className="text-emerald-800 font-medium">✓ You unlocked complimentary express shipping.</p>
              )}
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="text-zinc-500 text-sm mb-4">Your shopping bag is currently empty.</p>
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-3 rounded-full bg-zinc-950 text-[#F5F2EB] text-xs uppercase tracking-[0.15em] font-medium hover:bg-zinc-800 transition-colors"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex gap-4 pb-5 border-b border-zinc-200/80"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-xl bg-zinc-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-zinc-500">{item.brand}</p>
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={() => setIsCartOpen(false)}
                            className="text-sm font-medium text-zinc-950 hover:underline line-clamp-1"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.productId, item.size, item.color)}
                          className="text-zinc-400 hover:text-red-600 p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-zinc-500 mt-1">
                        {item.size} • {item.color}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-zinc-300 rounded-full bg-white/60">
                          <button
                            onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                            className="p-1.5 hover:bg-zinc-200/60 rounded-l-full cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                            className="p-1.5 hover:bg-zinc-200/60 rounded-r-full cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-zinc-950">
                          {formatINR(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-zinc-200 bg-white/60 backdrop-blur-md space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Subtotal</span>
                  <span className="text-lg font-semibold text-zinc-950">{formatINR(subtotal)}</span>
                </div>
                <p className="text-[11px] text-zinc-500">
                  Taxes, coupons, and shipping options calculated at checkout.
                </p>
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3.5 rounded-full bg-zinc-950 text-[#F5F2EB] text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
