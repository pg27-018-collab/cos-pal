'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { ArrowRight, Download } from 'lucide-react';

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Welcome to COS PAL Atelier Dispatch');
    setEmail('');
  };

  return (
    <footer className="bg-zinc-950 text-[#F5F2EB] pt-20 pb-10 px-6 sm:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
        <div className="md:col-span-4 space-y-5">
          <h3 className="text-2xl font-bold tracking-[0.25em] uppercase">COS PAL</h3>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
            Fashion beyond boundaries. A futuristic luxury house crafting architectural apparel,
            3D-engineered footwear, and biometric wearables.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center gap-2 pt-2 max-w-sm">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Join the Atelier Dispatch"
              className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#B4A7D6]"
            />
            <button
              type="submit"
              className="p-2.5 rounded-full bg-[#F5F2EB] text-zinc-950 hover:bg-[#B4A7D6] transition-colors cursor-pointer"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-3">
            <a
              href="https://cos-pal-wear-your-world.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#F5F2EB] text-zinc-950 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#B4A7D6] transition-colors"
            >
              <Download className="w-4 h-4" />
              Download COS PAL App
            </a>
          </div>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-400">Collections</h4>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            <li><Link href="/shop?category=mens-clothing" className="hover:text-white">Men&apos;s Edit</Link></li>
            <li><Link href="/shop?category=womens-clothing" className="hover:text-white">Women&apos;s Edit</Link></li>
            <li><Link href="/shop?category=streetwear" className="hover:text-white">Urban Streetwear</Link></li>
            <li><Link href="/shop?category=smart-wearables" className="hover:text-white">Tech Wearables</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-400">Client Services</h4>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            <li><Link href="/account" className="hover:text-white">Order Tracking &amp; Account</Link></li>
            <li><Link href="/shipping-returns" className="hover:text-white">Shipping &amp; Returns</Link></li>
            <li><Link href="/size-guide" className="hover:text-white">Size &amp; Fit Guide</Link></li>
            <li><Link href="/admin" className="hover:text-[#B4A7D6]">Admin Portal</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-400">Legal &amp; Atelier</h4>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            <li><Link href="/about" className="hover:text-white">About COS PAL</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li className="text-zinc-500 text-xs pt-2">Mumbai • Milan • Tokyo</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p>© 2026 COS PAL Atelier. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <span>Instagram</span>
          <span>X / Twitter</span>
          <span>YouTube</span>
        </div>
      </div>
    </footer>
  );
}
