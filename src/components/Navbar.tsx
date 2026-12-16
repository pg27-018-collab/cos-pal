'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { Search, ShoppingBag, Heart, User, Menu, X, ShieldCheck, Sun, Moon, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Men', href: '/shop?category=mens-clothing' },
  { label: 'Women', href: '/shop?category=womens-clothing' },
  { label: 'Streetwear', href: '/shop?category=streetwear' },
  { label: 'Wearables', href: '/shop?category=smart-wearables' },
  { label: 'Collections', href: '/shop' },
  { label: 'Custom Cosplay', href: '/custom-cosplay' },
  { label: 'Sale', href: '/shop?sort=price_asc' },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, setIsCartOpen, setIsSearchOpen, wishlistIds, user, toast, theme, toggleTheme } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 pointer-events-none">
        <div className="max-w-7xl mx-auto pointer-events-auto bg-[#F5F2EB]/85 backdrop-blur-xl border border-zinc-900/10 rounded-full px-5 sm:px-7 py-3 flex items-center justify-between gap-4 shadow-sm">
          {/* Brand + Back */}
          <div className="flex items-center gap-2.5 shrink-0">
            {pathname !== '/' && (
              <button
                onClick={() => router.back()}
                className="p-1.5 rounded-full bg-zinc-950/5 hover:bg-zinc-950/15 text-zinc-900 transition-colors cursor-pointer"
                aria-label="Go back"
                title="Go Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <Link href="/custom-cosplay" className="text-lg sm:text-xl font-extrabold tracking-[0.2em] text-zinc-950 uppercase whitespace-nowrap shrink-0">
              COS PAL
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[11px] uppercase tracking-[0.12em] text-zinc-900 hover:text-zinc-950 transition-colors font-semibold whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={toggleTheme}
              className="px-3 py-1.5 rounded-full bg-zinc-950/5 hover:bg-zinc-950/10 text-zinc-800 transition-colors cursor-pointer flex items-center gap-1.5 text-[11px] font-semibold"
              aria-label="Toggle Warm / Night Mode"
              title={theme === 'warm' ? 'Switch to Night Dark Mode' : 'Switch to Warm Mode'}
            >
              {theme === 'warm' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
              <span className="hidden sm:inline">{theme === 'warm' ? 'Night' : 'Warm'}</span>
            </button>

            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-full hover:bg-zinc-900/5 text-zinc-800 transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              href="/account?tab=wishlist"
              className="relative p-2 rounded-full hover:bg-zinc-900/5 text-zinc-800 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#B4A7D6] text-zinc-950 text-[10px] font-bold flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full hover:bg-zinc-900/5 text-zinc-800 transition-colors cursor-pointer"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-zinc-950 text-[#F5F2EB] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {mounted && user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2563EB] text-white text-[11px] font-semibold tracking-wide hover:bg-blue-700 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </Link>
            )}

            <Link
              href="/account"
              className="p-2 rounded-full hover:bg-zinc-900/5 text-zinc-800 transition-colors flex items-center gap-1.5"
              aria-label="Account"
            >
              <User className="w-4 h-4" />
              {mounted && user && (
                <span className="hidden xl:inline text-xs font-medium text-zinc-800">
                  {user.name.split(' ')[0]}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-zinc-900/5 text-zinc-800 cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#F5F2EB] pt-24 px-6 pb-8 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-light tracking-wide text-zinc-950 border-b border-zinc-200 pb-3"
                >
                  {item.label}
                </Link>
              ))}
              {user?.role === 'ADMIN' && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-xl font-medium text-[#2563EB] pt-2"
                >
                  Admin Dashboard →
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 right-6 z-[70] bg-zinc-950 text-[#F5F2EB] px-5 py-3 rounded-full text-xs font-medium tracking-wide shadow-2xl border border-white/10"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
