import React from 'react';
import { Truck, RotateCcw, ShieldCheck } from 'lucide-react';

export default function ShippingReturnsPage() {
  return (
    <div className="pt-32 pb-24 px-6 sm:px-10 max-w-4xl mx-auto space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-semibold">Client Services</p>
        <h1 className="text-4xl font-bold text-zinc-950 mt-2">Shipping &amp; Returns</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200 space-y-2">
          <Truck className="w-5 h-5 text-zinc-950" />
          <h2 className="font-bold text-base">Express Delivery</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Complimentary standard shipping on orders above ₹5,000 (3–5 business days). Express
            1–2 day air courier available for ₹499.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200 space-y-2">
          <RotateCcw className="w-5 h-5 text-zinc-950" />
          <h2 className="font-bold text-base">14-Day Returns</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Effortless 14-day returns and size exchanges on all ready-to-wear pieces with original
            tags intact.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200 space-y-2">
          <ShieldCheck className="w-5 h-5 text-zinc-950" />
          <h2 className="font-bold text-base">Insured Couture</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Every couture gown and custom cosplay commission ships in protective garment boxes with
            full transit insurance.
          </p>
        </div>
      </div>
    </div>
  );
}
