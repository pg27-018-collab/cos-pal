'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Hero3DScene() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 10, y: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full relative flex items-center justify-center perspective-[1200px]"
    >
      {/* Runway Spotlight Cone & Halo */}
      <div
        className="absolute inset-0 pointer-events-none rounded-[2.5rem]"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(255,255,255,0.95) 0%, rgba(180,167,214,0.35) 38%, rgba(28,22,34,0.12) 72%, transparent 100%)',
        }}
      />
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-white/80 blur-3xl pointer-events-none" />

      {/* Centered Spotlight Gown Frame */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 20 }}
        className="relative w-full max-w-[430px] h-[480px] sm:h-[580px] lg:h-[630px] rounded-[2.2rem] overflow-hidden shadow-[0_25px_70px_-15px_rgba(28,22,34,0.45)] border-2 border-white/80 bg-[#1C1622]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <img
          src="/images/hero-gown.png"
          alt="COS PAL Signature Couture Gown"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />

        {/* Subtle Spotlight Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, transparent 45%, rgba(28,22,34,0.45) 100%)',
          }}
        />

        {/* Floating Editorial Tag */}
        <div className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-[#1C1622]/85 backdrop-blur-md text-[#FAF7F2] text-[10px] uppercase tracking-[0.22em] font-semibold">
          Spotlight • Couture Edit
        </div>

        {/* Bottom Glassmorphic Spec */}
        <div className="absolute bottom-5 inset-x-5 p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-white/70 flex items-center justify-between shadow-lg">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">Signature Piece</p>
            <p className="text-xs sm:text-sm font-bold text-[#1C1622]">Glacier Shimmer Ball Gown</p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#1C1622] text-[#FAF7F2] text-[11px] font-semibold">
            ₹34,999
          </span>
        </div>
      </motion.div>
    </div>
  );
}
