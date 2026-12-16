'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowDown, Sparkles, SlidersHorizontal, Heart, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard, { ProductCardData } from '@/components/ProductCard';
import Hero3DScene from '@/components/three/Hero3DScene';
import { useStore } from '@/context/StoreContext';

gsap.registerPlugin(ScrollTrigger);

const QUICK_CATEGORIES = [
  { label: 'All Styles', href: '/shop' },
  { label: 'Dresses & Couture', href: '/shop?category=womens-clothing' },
  { label: "Men's Edit", href: '/shop?category=mens-clothing' },
  { label: 'Streetwear', href: '/shop?category=streetwear' },
  { label: 'Sneakers', href: '/shop?category=sneakers-footwear' },
  { label: 'Smart Wearables', href: '/shop?category=smart-wearables' },
];

const COLLECTIONS = [
  {
    name: 'Celestial Couture',
    desc: 'Shimmering ball gowns, draped silk, and runway silhouettes.',
    bg: 'bg-[#E6DFF2] text-[#1C1622]',
    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
    href: '/shop?category=womens-clothing',
  },
  {
    name: 'Urban Streetwear',
    desc: 'Heavyweight organic jersey & kinetic utility silhouettes.',
    bg: 'bg-[#1C1622] text-[#FAF7F2]',
    img: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
    href: '/shop?collection=Urban+Streetwear',
  },
  {
    name: 'Minimal Essentials',
    desc: 'Architectural basics in warm ivory, sand, and merino.',
    bg: 'bg-[#F3E8E2] text-[#1C1622]',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    href: '/shop?collection=Minimal+Essentials',
  },
  {
    name: 'Future Formals',
    desc: 'Breathable Japanese wool tailoring for the modern atelier.',
    bg: 'bg-[#DCE8F5] text-[#1C1622]',
    img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    href: '/shop?collection=Future+Formals',
  },
  {
    name: 'Everyday Luxury',
    desc: 'Grade-A Mongolian cashmere and Como silk capsules.',
    bg: 'bg-[#EAE0D5] text-[#1C1622]',
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
    href: '/shop?collection=Everyday+Luxury',
  },
  {
    name: 'Tech Wearables',
    desc: 'Titanium biometric watches, smart rings & audio eyewear.',
    bg: 'bg-[#DCEFE3] text-[#1C1622]',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    href: '/shop?collection=Tech+Wearables',
  },
];

const STYLISH_DRESSES = [
  {
    id: 'glacier-ball-gown',
    name: 'Glacier Shimmer Ball Gown',
    tag: 'Signature Couture',
    price: '₹34,999',
    priceValue: 34999,
    material: 'Layered Organza & Hand-Beaded Tulle',
    img: '/images/hero-model-side.jpg',
    href: '/shop?category=womens-clothing',
  },
  {
    id: 'champagne-draped-gown',
    name: 'Champagne Draped Silk Gown',
    tag: 'Red Carpet Edit',
    price: '₹42,999',
    priceValue: 42999,
    material: 'Crystal-Beaded Tulle & Silk Organza',
    img: '/images/dresses/dress-champagne.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'crimson-beaded-gown',
    name: 'Crimson Beaded Couture Gown',
    tag: 'Runway Capsule',
    price: '₹45,999',
    priceValue: 45999,
    material: 'Hand-Embellished Ruby Tulle & Satin',
    img: '/images/dresses/dress-crimson.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'seraphim-winged-gown',
    name: 'Seraphim Winged Lace Gown',
    tag: 'Fantasy Couture',
    price: '₹54,999',
    priceValue: 54999,
    material: 'Ivory Chantilly Lace & Sculpted Wings',
    img: '/images/dresses/dress-angel.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'emerald-crystal-gown',
    name: 'Emerald Crystal Witch Gown',
    tag: 'Avant-Garde Edit',
    price: '₹49,999',
    priceValue: 49999,
    material: 'Emerald Velvet & Faceted Crystal',
    img: '/images/dresses/dress-emerald.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'noir-batwing-gown',
    name: 'Noir Batwing Lace Gown',
    tag: 'Gothic Couture',
    price: '₹52,999',
    priceValue: 52999,
    material: 'Black Guipure Lace & Sheer Silk',
    img: '/images/dresses/dress-noir-wings.jpg',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'celestial-gold-wings',
    name: 'Celestial Gold-Winged Gown',
    tag: 'Runway Fantasy',
    price: '₹64,999',
    priceValue: 64999,
    material: 'Metallic Brocade & Sculpted Wings',
    img: '/images/dresses/couture-gold-wings.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'monarch-chiffon-wings',
    name: 'Monarch Silk Wing Gown',
    tag: 'Editorial Couture',
    price: '₹58,999',
    priceValue: 58999,
    material: 'Layered Organza & Ivory Silk',
    img: '/images/dresses/couture-monarch-wings.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'obsidian-hooded-gown',
    name: 'Obsidian Hooded Organza Gown',
    tag: 'Noir Atelier',
    price: '₹44,999',
    priceValue: 44999,
    material: 'Sheer Pleated Silk Organza',
    img: '/images/dresses/couture-obsidian-hood.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'phoenix-flame-gown',
    name: 'Phoenix Flame Ombre Gown',
    tag: 'Signature Couture',
    price: '₹56,999',
    priceValue: 56999,
    material: 'Hand-Dyed Silk Chiffon & Ruby Gem',
    img: '/images/dresses/couture-phoenix-flame.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'ocean-wave-gown',
    name: 'Oceanic Pearl Ruffle Gown',
    tag: 'Celestial Edit',
    price: '₹48,999',
    priceValue: 48999,
    material: 'Ombre Organza & Freshwater Pearls',
    img: '/images/dresses/couture-ocean-wave.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'siren-coral-gown',
    name: 'Siren Gold-Coral Couture Gown',
    tag: 'Runway Capsule',
    price: '₹62,999',
    priceValue: 62999,
    material: 'Midnight Tulle & Gold-Leaf Coral',
    img: '/images/dresses/couture-siren-coral.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'peacock-royal-gown',
    name: 'Royal Peacock Feather Gown',
    tag: 'Heritage Couture',
    price: '₹68,999',
    priceValue: 68999,
    material: 'Emerald Velvet & Gold Embroidery',
    img: '/images/dresses/couture-peacock-royal.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'emerald-corset-gown',
    name: 'Emerald Crystal Corset Gown',
    tag: 'Evening Edit',
    price: '₹51,999',
    priceValue: 51999,
    material: 'Boned Mesh & Emerald Crystals',
    img: '/images/dresses/couture-emerald-corset.png',
    href: '/shop?category=luxury-fashion',
  },
  {
    id: 'emerald-dragon-heels',
    name: 'Emerald Dragon Sculpted Heels',
    tag: 'Couture Footwear',
    price: '₹28,999',
    priceValue: 28999,
    material: 'Gilded Brass & Emerald Crystal',
    img: '/images/dresses/couture-dragon-heels.jpg',
    href: '/shop?category=sneakers-footwear',
  },
  {
    id: 'bohemian-corset-drape',
    name: 'Marbled Silk & Corset Ensemble',
    tag: 'Modern Editorial',
    price: '₹32,999',
    priceValue: 32999,
    material: 'Brocade Corset & Marbled Silk',
    img: '/images/dresses/couture-pirate-corset.png',
    href: '/shop?category=womens-clothing',
  },
];

const DRESS_TINTS = [
  { name: 'Original', hex: 'transparent' },
  { name: 'Muted Lavender', hex: '#B4A7D6' },
  { name: 'Rose Champagne', hex: '#E8B4B8' },
  { name: 'Ice Blue', hex: '#93C5FD' },
  { name: 'Mint Sage', hex: '#A7D7C5' },
];

export default function HomeClient({
  trendingProducts,
  newArrivals,
  allProducts,
}: {
  trendingProducts: ProductCardData[];
  newArrivals: ProductCardData[];
  allProducts: ProductCardData[];
}) {
  const { addToCart, theme } = useStore();
  const heroRef = useRef<HTMLDivElement>(null);
  const quickNavRef = useRef<HTMLDivElement>(null);
  const [activeDress, setActiveDress] = useState(STYLISH_DRESSES[0]);
  const [dressTint, setDressTint] = useState(DRESS_TINTS[0]);

  const HERO_SLIDES = [
    { img: '/images/hero-model-side.jpg', title: 'Dress for the', italic: 'season!', tag: '• COS PAL COUTURE EDIT •' },
    { img: '/images/dresses/dress-champagne.png', title: 'Elegance in', italic: 'every fold.', tag: '• RED CARPET CAPSULE •' },
    { img: '/images/dresses/dress-crimson.png', title: 'Bold, timeless', italic: 'couture.', tag: '• RUNWAY SIGNATURE •' },
  ];

  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const scrollQuickNav = (dir: 'left' | 'right') => {
    if (!quickNavRef.current) return;
    quickNavRef.current.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
  };

  // Personalised Shopping State
  const [prefCategory, setPrefCategory] = useState('All');
  const [prefPalette, setPrefPalette] = useState('Rose & Lavender');
  const [prefStyle, setPrefStyle] = useState('Couture & Editorial');
  const [prefBudget, setPrefBudget] = useState(35000);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const recommendedProducts = allProducts
    .filter((p) => {
      const price = p.discountPrice ?? p.price;
      const matchesBudget = price <= prefBudget;
      const slug = p.category?.slug || '';
      const matchesCat =
        prefCategory === 'All' ||
        (prefCategory === 'Men' && slug === 'mens-clothing') ||
        (prefCategory === 'Women' && slug === 'womens-clothing') ||
        (prefCategory !== 'Men' &&
          prefCategory !== 'Women' &&
          p.category?.name.toLowerCase().includes(prefCategory.toLowerCase()));
      return matchesBudget && matchesCat;
    })
    .slice(0, 4);

  return (
    <div
      ref={heroRef}
      className={`overflow-x-hidden transition-colors duration-300 ${
        theme === 'dark' ? 'bg-[#0F0D13] text-[#FAF7F2]' : 'bg-[#FAF7F2] text-[#1C1622]'
      }`}
    >
      {/* 1. IMMERSIVE EDITORIAL HERO BANNER */}
      <section className="relative min-h-[78vh] w-full flex items-center pt-28 pb-16 px-6 sm:px-12 overflow-hidden bg-gradient-to-r from-[#D8BC9E] via-[#E8D5C1] to-[#FAF7F2]">
        <img
          src="/images/hero-gown.jpg"
          alt="COS PAL Couture Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-20 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left Signature Gown Slider */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="w-full max-w-[390px] aspect-[3/4] relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/80 bg-[#F3E8E2]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={HERO_SLIDES[heroSlide].img}
                  src={HERO_SLIDES[heroSlide].img}
                  alt="COS PAL Couture Slide"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="w-full h-full object-cover object-center"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Right Editorial Typography */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-8 lg:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroSlide}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="space-y-6"
              >
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#4A3323]/80 font-semibold">
                  {HERO_SLIDES[heroSlide].tag}
                </p>

                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-serif font-normal tracking-[-0.02em] leading-tight text-[#3B2618]">
                  {HERO_SLIDES[heroSlide].title} <span className="italic">{HERO_SLIDES[heroSlide].italic}</span>
                </h1>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/shop"
                className="px-9 py-3.5 border border-[#4A3323] text-[#4A3323] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#4A3323] hover:text-white transition-all"
              >
                Shop Now
              </Link>
              <a
                href="#dress-lookbook"
                className="px-9 py-3.5 bg-white/90 text-[#3B2618] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-white transition-all shadow-sm"
              >
                Couture Dresses
              </a>
              <Link
                href="/custom-cosplay"
                className="px-9 py-3.5 bg-[#3B2618] text-white text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#4A3323] transition-all shadow-sm"
              >
                Custom Cosplay
              </Link>
            </div>

            {/* Slide Indicator Dots */}
            <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setHeroSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    heroSlide === idx ? 'w-8 bg-[#4A3323]' : 'w-2 bg-[#4A3323]/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CIRCULAR QUICK SHOP STRIP */}
      <section id="quick-nav" className="py-10 px-6 sm:px-10 bg-white border-b border-zinc-200/70">
        <div className="max-w-6xl mx-auto relative flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollQuickNav('left')}
            aria-label="Scroll left"
            className="w-10 h-10 rounded-full bg-white border border-zinc-200 shadow-sm flex items-center justify-center text-[#3B2618] hover:bg-[#FAF7F2] shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={quickNavRef}
            className="flex-1 flex items-center gap-6 overflow-x-auto pb-2 scroll-smooth"
          >
            {STYLISH_DRESSES.map((d) => (
              <Link
                key={d.id}
                href={`/couture/${d.id}`}
                className="group flex flex-col items-center gap-2 shrink-0"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#E8D5C1] group-hover:border-[#4A3323] transition-colors shadow-sm">
                  <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <span className="text-[11px] font-bold text-[#3B2618] max-w-[100px] truncate text-center">
                  {d.name}
                </span>
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollQuickNav('right')}
            aria-label="Scroll right"
            className="w-10 h-10 rounded-full bg-white border border-zinc-200 shadow-sm flex items-center justify-center text-[#3B2618] hover:bg-[#FAF7F2] shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* EDITORIAL COLLAGE STRIP (Alternating Tall & Stacked Tiles) */}
      <section className="py-10 px-4 sm:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 h-[420px] sm:h-[460px]">
          {/* Col 1: Tall */}
          <Link href={`/couture/${STYLISH_DRESSES[1].id}`} className="group relative overflow-hidden rounded-lg bg-[#F3E8E2] h-full min-h-0">
            <img src={STYLISH_DRESSES[1].img} alt={STYLISH_DRESSES[1].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </Link>

          {/* Col 2: 2 Stacked */}
          <div className="grid grid-rows-2 gap-3 h-full min-h-0">
            <Link href={`/couture/${STYLISH_DRESSES[2].id}`} className="group relative overflow-hidden rounded-lg bg-[#F3E8E2] min-h-0">
              <img src={STYLISH_DRESSES[2].img} alt={STYLISH_DRESSES[2].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </Link>
            <Link href={`/couture/${STYLISH_DRESSES[3].id}`} className="group relative overflow-hidden rounded-lg bg-[#F3E8E2]">
              <img src={STYLISH_DRESSES[3].img} alt={STYLISH_DRESSES[3].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </Link>
          </div>

          {/* Col 3: Tall */}
          <Link href={`/couture/${STYLISH_DRESSES[4].id}`} className="group relative overflow-hidden rounded-lg bg-[#F3E8E2] hidden sm:block">
            <img src={STYLISH_DRESSES[4].img} alt={STYLISH_DRESSES[4].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </Link>

          {/* Col 4: 2 Stacked */}
          <div className="hidden lg:grid grid-rows-2 gap-3 h-full">
            <Link href={`/couture/${STYLISH_DRESSES[5].id}`} className="group relative overflow-hidden rounded-lg bg-[#F3E8E2]">
              <img src={STYLISH_DRESSES[5].img} alt={STYLISH_DRESSES[5].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </Link>
            <Link href={`/couture/${STYLISH_DRESSES[6].id}`} className="group relative overflow-hidden rounded-lg bg-[#F3E8E2]">
              <img src={STYLISH_DRESSES[6].img} alt={STYLISH_DRESSES[6].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </Link>
          </div>

          {/* Col 5: Tall */}
          <Link href={`/couture/${STYLISH_DRESSES[7].id}`} className="group relative overflow-hidden rounded-lg bg-[#F3E8E2] hidden lg:block">
            <img src={STYLISH_DRESSES[7].img} alt={STYLISH_DRESSES[7].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </Link>
        </div>
      </section>

      {/* 2. SECTION A: FEATURED COLLECTIONS */}
      <section id="collections" className="py-24 px-6 sm:px-10 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#7C3AED] font-semibold">Curated Worlds</p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1C1622] mt-2">
              Featured Collections
            </h2>
          </div>
          <Link href="/shop" className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1622] hover:underline flex items-center gap-1.5">
            View All 50+ Pieces <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className={`group relative rounded-3xl overflow-hidden ${col.bg} p-7 min-h-[340px] flex flex-col justify-between border border-zinc-900/10 shadow-sm hover:shadow-xl transition-shadow`}
            >
              <img
                src={col.img}
                alt={col.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 group-hover:scale-105 transition-all duration-700"
              />
              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-[0.22em] opacity-75">0{idx + 1} / Collection</span>
                <h3 className="text-2xl font-bold mt-2">{col.name}</h3>
                <p className="text-sm opacity-85 mt-2 max-w-xs">{col.desc}</p>
              </div>
              <div className="relative z-10 pt-6">
                <Link
                  href={col.href}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 text-[#1C1622] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-white transition-colors shadow-sm"
                >
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. SECTION B: TRENDING NOW */}
      <section className="py-24 px-6 sm:px-10 bg-gradient-to-b from-[#F3E8E2]/50 to-[#FAF7F2] border-y border-zinc-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#7C3AED] font-semibold">Most Coveted</p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1C1622] mt-2">
                Trending Now
              </h2>
            </div>
            <Link href="/shop?sort=rating" className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1622] hover:underline flex items-center gap-1.5">
              Shop Top Rated <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTION C: STYLISH DRESSES LOOKBOOK (Replaces 3D Models) */}
      <section id="dress-lookbook" className="py-24 px-6 sm:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6DFF2] text-[#1C1622] text-[11px] uppercase tracking-[0.18em] font-semibold">
              <Heart className="w-3.5 h-3.5 text-[#7C3AED]" />
              Couture Dress Studio
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1C1622]">
              Stylish Dresses <br />
              <span className="font-serif italic font-normal text-[#4C3F5E]">For Every Moment.</span>
            </h2>

            {/* Dress Selector (Top 4 Featured) */}
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 font-semibold">Select Dress</p>
              <div className="flex flex-wrap gap-2">
                {STYLISH_DRESSES.slice(0, 4).map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setActiveDress(d)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      activeDress.id === d.id
                        ? 'bg-[#1C1622] text-[#FAF7F2] shadow-md'
                        : 'bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    {d.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Colorway Tone Switcher */}
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 font-semibold">
                Preview Tone: <span className="text-[#1C1622]">{dressTint.name}</span>
              </p>
              <div className="flex items-center gap-3">
                {DRESS_TINTS.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setDressTint(c)}
                    title={c.name}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform ${
                      dressTint.name === c.name ? 'border-[#1C1622] scale-115 shadow-md' : 'border-zinc-200'
                    }`}
                    style={{
                      backgroundColor: c.hex === 'transparent' ? '#FAF7F2' : c.hex,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#F3E8E2]/70 border border-zinc-200/80 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">{activeDress.tag}</p>
                <p className="text-sm font-bold text-[#1C1622] mt-0.5">{activeDress.material}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  addToCart({
                    productId: activeDress.id,
                    slug: activeDress.id,
                    name: activeDress.name,
                    brand: 'COS PAL Couture',
                    image: activeDress.img,
                    price: activeDress.priceValue,
                    size: 'M',
                    color: dressTint.name,
                    quantity: 1,
                  })
                }
                className="px-5 py-2.5 rounded-full bg-[#1C1622] text-[#FAF7F2] text-xs font-semibold shrink-0 hover:bg-[#32283D] flex items-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Add {activeDress.price}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDress.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="relative h-[460px] sm:h-[540px] rounded-[2rem] overflow-hidden shadow-2xl border border-zinc-200 bg-[#F3E8E2]"
              >
                <img
                  src={activeDress.img}
                  alt={activeDress.name}
                  className="w-full h-full object-cover object-center"
                />
                {dressTint.hex !== 'transparent' && (
                  <div
                    className="absolute inset-0 pointer-events-none mix-blend-color opacity-30 transition-colors duration-300"
                    style={{ backgroundColor: dressTint.hex }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* All 6 Couture & Fantasy Dresses Visible Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STYLISH_DRESSES.map((dress) => (
            <div
              key={dress.id}
              className="group rounded-3xl overflow-hidden bg-white/80 border border-zinc-200/80 shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <Link href={`/couture/${dress.id}`} className="relative aspect-[3/4] overflow-hidden bg-[#F3E8E2] block">
                <img
                  src={dress.img}
                  alt={dress.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1C1622]/85 text-[#FAF7F2] text-[10px] uppercase tracking-wider font-semibold">
                  {dress.tag}
                </span>
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <Link href={`/couture/${dress.id}`}>
                  <h3 className="text-base font-bold text-[#1C1622] hover:underline">{dress.name}</h3>
                  <p className="text-xs text-zinc-500 mt-1">{dress.material}</p>
                </Link>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-base font-bold text-[#1C1622]">{dress.price}</span>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        productId: dress.id,
                        slug: dress.id,
                        name: dress.name,
                        brand: 'COS PAL Couture',
                        image: dress.img,
                        price: dress.priceValue,
                        size: 'M',
                        color: 'Original',
                        quantity: 1,
                      })
                    }
                    className="px-4 py-2 rounded-full bg-[#1C1622] text-[#FAF7F2] text-xs font-semibold hover:bg-[#32283D] flex items-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SECTION D: NEW ARRIVALS */}
      <section id="new-arrivals" className="py-24 px-6 sm:px-10 bg-[#1C1622] text-[#FAF7F2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C8B6E2] font-medium">Just Landed</p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-2">New Arrivals</h2>
            </div>
            <Link href="/shop" className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FAF7F2] hover:text-[#C8B6E2] flex items-center gap-1.5">
              View Full Drop <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory">
            {newArrivals.slice(0, 8).map((product) => (
              <div key={product.id} className="min-w-[270px] sm:min-w-[300px] snap-start text-zinc-950">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SECTION E: FASHION EDITORIAL */}
      <section className="py-28 px-6 sm:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80"
              alt="COS PAL Editorial 1"
              className="w-full h-80 sm:h-[440px] object-cover rounded-3xl shadow-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80"
              alt="COS PAL Editorial 2"
              className="w-full h-80 sm:h-[440px] object-cover rounded-3xl mt-10 shadow-lg"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#7C3AED] font-semibold">COS PAL Journal • Issue 04</p>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[0.95] text-[#1C1622]">
              STYLE IS AN <br />
              <span className="font-serif italic font-normal text-[#4C3F5E]">ATTITUDE.</span>
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed">
              Our Autumn/Winter 2026 editorial explores the intersection of quiet luxury, expressive
              couture dresses, and effortless everyday comfort.
            </p>
            <Link
              href="/shop?collection=Everyday+Luxury"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C1622] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#32283D] transition-colors"
            >
              Read &amp; Shop The Edit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. SECTION F: PERSONALISED SHOPPING */}
      <section className="py-24 px-6 sm:px-10 bg-gradient-to-br from-[#E6DFF2]/70 via-[#FAF7F2] to-[#F3E8E2]/80 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#7C3AED] font-semibold mb-2">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Personalised Atelier
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1C1622]">
                Curated For You
              </h2>
            </div>
            <p className="text-sm text-zinc-600 max-w-md">
              Select your category, palette, and budget to discover pieces tailored to your style.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-3xl bg-white/85 backdrop-blur-md border border-zinc-200/80 mb-10 shadow-sm">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">
                Category
              </label>
              <select
                value={prefCategory}
                onChange={(e) => setPrefCategory(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1C1622]"
              >
                <option value="All">All Categories</option>
                <option value="Women">Dresses &amp; Women&apos;s</option>
                <option value="Men">Men&apos;s Clothing</option>
                <option value="Streetwear">Streetwear</option>
                <option value="Sneakers">Sneakers &amp; Footwear</option>
                <option value="Wearables">Smart Wearables</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">
                Colour Palette
              </label>
              <select
                value={prefPalette}
                onChange={(e) => setPrefPalette(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1C1622]"
              >
                <option>Rose &amp; Lavender</option>
                <option>Ivory &amp; Champagne</option>
                <option>Ice Blue &amp; Charcoal</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">
                Style Preference
              </label>
              <select
                value={prefStyle}
                onChange={(e) => setPrefStyle(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1C1622]"
              >
                <option>Couture &amp; Editorial</option>
                <option>Minimalist</option>
                <option>Urban Street</option>
                <option>Tech-Forward</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">
                Max Budget: ₹{prefBudget.toLocaleString('en-IN')}
              </label>
              <input
                type="range"
                min={5000}
                max={70000}
                step={2500}
                value={prefBudget}
                onChange={(e) => setPrefBudget(Number(e.target.value))}
                className="w-full accent-[#1C1622] mt-2 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
