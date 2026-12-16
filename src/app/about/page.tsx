import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 px-6 sm:px-10 max-w-4xl mx-auto space-y-14">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-semibold">
          Mumbai • Milan • Tokyo
        </p>
        <h1 className="text-4xl sm:text-6xl font-serif font-normal tracking-tight text-zinc-950">
          About <span className="italic">COS PAL</span>
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
          COS PAL is a contemporary luxury fashion and bespoke cosplay atelier where architectural
          tailoring meets fantasy couture and smart wearables.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-3xl bg-white/80 border border-zinc-200 space-y-3 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[#7C3AED] font-semibold">Our Mission</p>
          <h2 className="text-2xl font-bold text-zinc-950">Wear Your World.</h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            To empower every individual to express their boldest identity—whether on a red carpet,
            a convention stage, or everyday city streets—through ethical craftsmanship, precision
            fit, and timeless design.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white/80 border border-zinc-200 space-y-3 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[#2563EB] font-semibold">Our Vision</p>
          <h2 className="text-2xl font-bold text-zinc-950">Fashion Beyond Boundaries.</h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            To bridge high-fashion couture, character-inspired artistry, and next-generation wearable
            technology into one seamless global atelier accessible from anywhere.
          </p>
        </div>
      </div>

      <div className="pt-4 flex flex-wrap gap-4">
        <Link
          href="/shop"
          className="px-7 py-3.5 rounded-full bg-zinc-950 text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 hover:bg-zinc-800 transition-colors"
        >
          Explore Collections <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/custom-cosplay"
          className="px-7 py-3.5 rounded-full border border-zinc-300 text-zinc-950 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white transition-colors"
        >
          Custom Cosplay Atelier
        </Link>
      </div>
    </div>
  );
}
