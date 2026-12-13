'use client';

import React, { useState, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { ShoppingBag, Truck, RotateCcw, Ruler, X, Sparkles, Star, CheckCircle2 } from 'lucide-react';

const COUTURE_CATALOG = [
  { id: 'glacier-ball-gown', name: 'Glacier Shimmer Ball Gown', tag: 'Signature Couture', price: 34999, material: 'Layered Organza & Hand-Beaded Tulle', img: '/images/hero-model-side.jpg' },
  { id: 'champagne-draped-gown', name: 'Champagne Draped Silk Gown', tag: 'Red Carpet Edit', price: 42999, material: 'Crystal-Beaded Tulle & Silk Organza', img: '/images/dresses/dress-champagne.png' },
  { id: 'crimson-beaded-gown', name: 'Crimson Beaded Couture Gown', tag: 'Runway Capsule', price: 45999, material: 'Hand-Embellished Ruby Tulle & Satin', img: '/images/dresses/dress-crimson.png' },
  { id: 'seraphim-winged-gown', name: 'Seraphim Winged Lace Gown', tag: 'Fantasy Couture', price: 54999, material: 'Ivory Chantilly Lace & Sculpted Wings', img: '/images/dresses/dress-angel.png' },
  { id: 'emerald-crystal-gown', name: 'Emerald Crystal Witch Gown', tag: 'Avant-Garde Edit', price: 49999, material: 'Emerald Velvet & Faceted Crystal', img: '/images/dresses/dress-emerald.png' },
  { id: 'noir-batwing-gown', name: 'Noir Batwing Lace Gown', tag: 'Gothic Couture', price: 52999, material: 'Black Guipure Lace & Sheer Silk', img: '/images/dresses/dress-noir-wings.jpg' },
  { id: 'celestial-gold-wings', name: 'Celestial Gold-Winged Gown', tag: 'Runway Fantasy', price: 64999, material: 'Metallic Brocade & Sculpted Wings', img: '/images/dresses/couture-gold-wings.png' },
  { id: 'monarch-chiffon-wings', name: 'Monarch Silk Wing Gown', tag: 'Editorial Couture', price: 58999, material: 'Layered Organza & Ivory Silk', img: '/images/dresses/couture-monarch-wings.png' },
  { id: 'obsidian-hooded-gown', name: 'Obsidian Hooded Organza Gown', tag: 'Noir Atelier', price: 44999, material: 'Sheer Pleated Silk Organza', img: '/images/dresses/couture-obsidian-hood.png' },
  { id: 'phoenix-flame-gown', name: 'Phoenix Flame Ombre Gown', tag: 'Signature Couture', price: 56999, material: 'Hand-Dyed Silk Chiffon & Ruby Gem', img: '/images/dresses/couture-phoenix-flame.png' },
  { id: 'ocean-wave-gown', name: 'Oceanic Pearl Ruffle Gown', tag: 'Celestial Edit', price: 48999, material: 'Ombre Organza & Freshwater Pearls', img: '/images/dresses/couture-ocean-wave.png' },
  { id: 'siren-coral-gown', name: 'Siren Gold-Coral Couture Gown', tag: 'Runway Capsule', price: 62999, material: 'Midnight Tulle & Gold-Leaf Coral', img: '/images/dresses/couture-siren-coral.png' },
  { id: 'peacock-royal-gown', name: 'Royal Peacock Feather Gown', tag: 'Heritage Couture', price: 68999, material: 'Emerald Velvet & Gold Embroidery', img: '/images/dresses/couture-peacock-royal.png' },
  { id: 'emerald-corset-gown', name: 'Emerald Crystal Corset Gown', tag: 'Evening Edit', price: 51999, material: 'Boned Mesh & Emerald Crystals', img: '/images/dresses/couture-emerald-corset.png' },
  { id: 'emerald-dragon-heels', name: 'Emerald Dragon Sculpted Heels', tag: 'Couture Footwear', price: 28999, material: 'Gilded Brass & Emerald Crystal', img: '/images/dresses/couture-dragon-heels.jpg' },
  { id: 'bohemian-corset-drape', name: 'Marbled Silk & Corset Ensemble', tag: 'Modern Editorial', price: 32999, material: 'Brocade Corset & Marbled Silk', img: '/images/dresses/couture-pirate-corset.png' },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const TONES = [
  { name: 'Original', hex: 'transparent' },
  { name: 'Muted Lavender', hex: '#B4A7D6' },
  { name: 'Rose Champagne', hex: '#E8B4B8' },
  { name: 'Ice Blue', hex: '#93C5FD' },
];

function CoutureDetailContent() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useStore();

  const dress = COUTURE_CATALOG.find((d) => d.id === id) || COUTURE_CATALOG[0];
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedTone, setSelectedTone] = useState(TONES[0]);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const handleAdd = (goCheckout = false) => {
    addToCart({
      productId: dress.id,
      slug: dress.id,
      name: dress.name,
      brand: 'COS PAL Couture',
      image: dress.img,
      price: dress.price,
      size: selectedSize,
      color: selectedTone.name,
      quantity: 1,
    });
    if (goCheckout) router.push('/checkout');
  };

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Image */}
        <div className="lg:col-span-6">
          <div className="relative rounded-[2rem] overflow-hidden bg-[#F3E8E2] aspect-[3/4] shadow-2xl border border-zinc-200">
            <img src={dress.img} alt={dress.name} className="w-full h-full object-cover" />
            {selectedTone.hex !== 'transparent' && (
              <div
                className="absolute inset-0 pointer-events-none mix-blend-color opacity-30 transition-colors duration-300"
                style={{ backgroundColor: selectedTone.hex }}
              />
            )}
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#7C3AED] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              COS PAL Couture • {dress.tag}
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mt-2">{dress.name}</h1>
            <p className="text-2xl sm:text-3xl font-bold mt-4">₹{dress.price.toLocaleString('en-IN')}</p>
          </div>

          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Hand-finished in the COS PAL Atelier from {dress.material}. Tailored for an unforgettable
            silhouette with custom-fitted internal boning and breathable silk lining.
          </p>

          {/* Tone Selection */}
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-2.5">
              Colorway Tone: <span className="text-zinc-950">{selectedTone.name}</span>
            </p>
            <div className="flex items-center gap-3">
              {TONES.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setSelectedTone(t)}
                  className={`w-9 h-9 rounded-full border-2 cursor-pointer transition-transform ${
                    selectedTone.name === t.name ? 'border-zinc-950 scale-110' : 'border-zinc-300'
                  }`}
                  style={{ backgroundColor: t.hex === 'transparent' ? '#FAF7F2' : t.hex }}
                  title={t.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                Select Size: <span className="text-zinc-950">{selectedSize}</span>
              </p>
              <button
                onClick={() => setShowSizeGuide(true)}
                className="text-xs text-zinc-600 hover:text-zinc-950 underline flex items-center gap-1 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" /> Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    selectedSize === s
                      ? 'bg-[#1C1622] text-[#FAF7F2] border-[#1C1622]'
                      : 'bg-white border-zinc-300 text-zinc-800 hover:border-zinc-950'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => handleAdd(false)}
              className="flex-1 py-4 rounded-full bg-[#1C1622] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 hover:bg-[#32283D] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag
            </button>
            <button
              onClick={() => handleAdd(true)}
              className="px-7 py-4 rounded-full bg-[#2563EB] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Buy Now
            </button>
          </div>

          <div className="pt-4 border-t border-zinc-200 space-y-2.5 text-xs text-zinc-600">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-zinc-950" />
              <span>Complimentary insured couture delivery across India in 3–5 business days.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-zinc-950" />
              <span>14-day effortless returns &amp; bespoke size exchanges.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Amazon-Style Customer Reviews */}
      <section className="mt-20 pt-14 border-t border-zinc-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold">Customer Reviews</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-semibold">4.9 out of 5</span>
              <span className="text-xs text-zinc-500">(3 verified reviews)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Rhea Kapoor',
              rating: 5,
              title: 'Breathtaking craftsmanship & fit',
              date: 'Verified Purchase • Mumbai',
              comment: `The ${dress.name} looks even more extraordinary in person. The ${dress.material} drapes effortlessly and feels weightless.`,
            },
            {
              name: 'Ananya Verma',
              rating: 5,
              title: 'True to size & runway quality',
              date: 'Verified Purchase • New Delhi',
              comment: 'Ordered size M and the tailored boning fit like a glove. Packaging and express delivery were seamless.',
            },
            {
              name: 'Meera Nair',
              rating: 4,
              title: 'Showstopper piece',
              date: 'Verified Purchase • Bengaluru',
              comment: 'Received endless compliments at our gala. Worth every rupee for the intricate detailing.',
            },
          ].map((rev, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-white/75 border border-zinc-200/80 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm text-zinc-950">{rev.name}</p>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> {rev.date}
              </p>
              <p className="font-semibold text-sm text-zinc-900">{rev.title}</p>
              <p className="text-xs text-zinc-600 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] text-zinc-950 rounded-3xl max-w-md w-full p-6 border border-zinc-200 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Couture Size Guide</h3>
              <button onClick={() => setShowSizeGuide(false)} className="p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-300 text-zinc-500 uppercase">
                  <th className="py-2">Size</th>
                  <th className="py-2">Bust (in)</th>
                  <th className="py-2">Waist (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                <tr><td className="py-2 font-semibold">XS</td><td>32–33</td><td>24–25</td></tr>
                <tr><td className="py-2 font-semibold">S</td><td>34–35</td><td>26–27</td></tr>
                <tr><td className="py-2 font-semibold">M</td><td>36–37</td><td>28–29</td></tr>
                <tr><td className="py-2 font-semibold">L</td><td>38–40</td><td>30–32</td></tr>
                <tr><td className="py-2 font-semibold">XL</td><td>41–43</td><td>33–35</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CoutureDetailPage() {
  return (
    <Suspense fallback={<div className="pt-36 text-center text-zinc-500">Loading couture piece...</div>}>
      <CoutureDetailContent />
    </Suspense>
  );
}
