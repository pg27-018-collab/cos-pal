'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Sparkles, ArrowRight, Ruler } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const SILHOUETTES = [
  'Ball Gown & Layered Tulle',
  'Winged Fantasy Couture',
  'Tactical / Comic Heroine',
  'Gothic Lace & Corset',
  'Cyber-Suit / Sci-Fi',
];

const FABRICS = [
  'Silk Organza & Crystal Tulle',
  'Crushed Velvet & Embroidery',
  'Guipure Lace & Satin',
  '3-Layer Tech Ripstop',
  'Hand-Beaded Chiffon',
];

export default function CustomCosplayPage() {
  const { showToast } = useStore();

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [characterName, setCharacterName] = useState('');
  const [universe, setUniverse] = useState('Anime / Manga');
  const [silhouette, setSilhouette] = useState(SILHOUETTES[0]);
  const [fabric, setFabric] = useState(FABRICS[0]);
  const [primaryColor, setPrimaryColor] = useState('#1C1622');
  const [accentColor, setAccentColor] = useState('#B4A7D6');
  const [sizeMode, setSizeMode] = useState<'standard' | 'custom'>('standard');
  const [standardSize, setStandardSize] = useState('M');
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [hips, setHips] = useState('');
  const [height, setHeight] = useState('');
  const [budget, setBudget] = useState('₹35,000 – ₹55,000');
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticketId = `CP-COSPLAY-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedId(ticketId);
    showToast(`Custom Cosplay request ${ticketId} submitted!`);
  };

  if (submittedId) {
    return (
      <div className="pt-32 pb-24 px-6 max-w-2xl mx-auto text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-semibold">
          COS PAL Bespoke Atelier
        </p>
        <h1 className="text-4xl font-bold text-zinc-950">Commission Received!</h1>
        <p className="text-sm text-zinc-600 leading-relaxed">
          Thank you, <span className="font-semibold text-zinc-950">{clientName}</span>. Our lead
          couture pattern-maker will review your <span className="font-semibold">{characterName}</span>{' '}
          design and reach out within 24 hours.
        </p>

        <div className="p-6 rounded-3xl bg-white/80 border border-zinc-200 text-left space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-500">Request ID</span>
            <span className="font-bold text-zinc-950">{submittedId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Character / Theme</span>
            <span className="font-medium text-zinc-950">{characterName} ({universe})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Silhouette &amp; Fabric</span>
            <span className="font-medium text-zinc-950">{silhouette}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Estimated Budget</span>
            <span className="font-semibold text-zinc-950">{budget}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <button
            onClick={() => setSubmittedId(null)}
            className="px-7 py-3.5 rounded-full border border-zinc-300 text-xs uppercase tracking-wider font-semibold cursor-pointer"
          >
            Submit Another Design
          </button>
          <Link
            href="/"
            className="px-7 py-3.5 rounded-full bg-[#1C1622] text-[#FAF7F2] text-xs uppercase tracking-wider font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E6DFF2] text-[#1C1622] text-[11px] uppercase tracking-[0.2em] font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
          Bespoke Cosplay Atelier
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-normal tracking-tight text-[#1C1622]">
          Customisable <span className="italic">Cosplay</span> Dress
        </h1>
        <p className="text-sm sm:text-base text-zinc-600">
          Bring your favorite anime, comic, game, or fantasy character to life—tailored to your exact
          measurements in the COS PAL Atelier.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 1. Character & Concept */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 border border-zinc-200 space-y-5 shadow-sm">
          <h2 className="text-lg font-bold text-[#1C1622]">1. Character &amp; Inspiration</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">
                Character / Dress Name *
              </label>
              <input
                required
                value={characterName}
                onChange={(e) => setCharacterName(e.target.value)}
                placeholder="e.g. Elsa Winter Gown / Violet Evergarden"
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">
                Universe / Category
              </label>
              <select
                value={universe}
                onChange={(e) => setUniverse(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              >
                <option>Anime / Manga</option>
                <option>Comic / Superhero</option>
                <option>Video Game</option>
                <option>Fantasy / Original Character</option>
                <option>Royal / Historical Couture</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">
                Dress Silhouette
              </label>
              <select
                value={silhouette}
                onChange={(e) => setSilhouette(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              >
                {SILHOUETTES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">
                Fabric &amp; Finish
              </label>
              <select
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              >
                {FABRICS.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-10 h-10 rounded-xl border border-zinc-300 cursor-pointer"
              />
              <div>
                <p className="text-xs font-semibold text-zinc-800">Primary Dress Color</p>
                <p className="text-[11px] text-zinc-500 uppercase">{primaryColor}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="w-10 h-10 rounded-xl border border-zinc-300 cursor-pointer"
              />
              <div>
                <p className="text-xs font-semibold text-zinc-800">Accent / Trim Color</p>
                <p className="text-[11px] text-zinc-500 uppercase">{accentColor}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Sizing & Measurements */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 border border-zinc-200 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#1C1622] flex items-center gap-2">
              <Ruler className="w-4 h-4" /> 2. Sizing &amp; Measurements
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSizeMode('standard')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  sizeMode === 'standard' ? 'bg-[#1C1622] text-white' : 'bg-zinc-100 text-zinc-700'
                }`}
              >
                Standard Size
              </button>
              <button
                type="button"
                onClick={() => setSizeMode('custom')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  sizeMode === 'custom' ? 'bg-[#1C1622] text-white' : 'bg-zinc-100 text-zinc-700'
                }`}
              >
                Custom Measurements
              </button>
            </div>
          </div>

          {sizeMode === 'standard' ? (
            <div className="flex flex-wrap gap-2.5">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStandardSize(s)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                    standardSize === s
                      ? 'bg-[#1C1622] text-white border-[#1C1622]'
                      : 'bg-white border-zinc-300 text-zinc-800'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <input
                value={bust}
                onChange={(e) => setBust(e.target.value)}
                placeholder="Bust (inches)"
                className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
              <input
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                placeholder="Waist (inches)"
                className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
              <input
                value={hips}
                onChange={(e) => setHips(e.target.value)}
                placeholder="Hips (inches)"
                className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
              <input
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="Height (cm / ft)"
                className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
            </div>
          )}
        </div>

        {/* 3. Timeline, Budget & Contact */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 border border-zinc-200 space-y-5 shadow-sm">
          <h2 className="text-lg font-bold text-[#1C1622]">3. Timeline, Budget &amp; Contact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">
                Budget Range
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              >
                <option>₹15,000 – ₹30,000</option>
                <option>₹35,000 – ₹55,000</option>
                <option>₹55,000 – ₹85,000</option>
                <option>₹85,000+ (Full Couture + Wings/Props)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">
                Target Event / Delivery Date
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Your Full Name *"
              className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
            />
            <input
              required
              type="email"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              placeholder="Email Address *"
              className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
            />
            <input
              required
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="Phone / WhatsApp *"
              className="rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
            />
          </div>

          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Special requests (e.g. detachable wings, LED accents, matching footwear, reference links)..."
            className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm bg-white"
          />

          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#1C1622] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 hover:bg-[#32283D] transition-colors cursor-pointer"
          >
            Submit Custom Cosplay Request
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
