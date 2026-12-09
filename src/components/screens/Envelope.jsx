import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';

/**
 * Tone-on-tone blind-embossed botanical reliefs for the lower-left and lower-right corners
 * of the cotton envelope body (matching the uncolored debossed peonies & buds in the reference).
 */
function BlindEmbossedEnvelopeFlorals() {
  return (
    <svg
      viewBox="0 0 320 220"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full z-[21] pointer-events-none"
    >
      <defs>
        <filter id="blindDeboss" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="-0.9" dy="-0.9" stdDeviation="0.55" floodColor="#FFFFFF" floodOpacity="0.82" />
          <feDropShadow dx="1.3" dy="1.5" stdDeviation="1.15" floodColor="#8B705C" floodOpacity="0.34" />
        </filter>
      </defs>

      {/* Lower-Left Blind-Embossed Peony, Serrated Leaves & Buds */}
      <g filter="url(#blindDeboss)" fill="#EFE3CF" stroke="#DAC6AC" strokeWidth="0.7">
        {/* Main sweeping stems */}
        <path
          d="M 14 210 C 32 184, 52 158, 72 132 M 26 206 C 58 202, 88 192, 114 176 M 44 166 C 36 142, 34 118, 36 96"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Leaves with subtle midrib veins */}
        <path d="M 16 178 C 8 164, 14 148, 28 156 C 30 168, 24 176, 16 178 Z" />
        <path d="M 18 175 L 25 160" fill="none" strokeWidth="0.55" />
        <path d="M 28 134 C 14 126, 16 112, 30 118 C 34 124, 32 132, 28 134 Z" />
        <path d="M 68 188 C 78 176, 98 178, 98 190 C 88 196, 76 194, 68 188 Z" />
        <path d="M 71 188 L 93 186" fill="none" strokeWidth="0.55" />
        <path d="M 88 168 C 98 156, 116 158, 114 170 C 104 176, 94 174, 88 168 Z" />
        <path d="M 38 112 C 48 100, 58 104, 54 116 C 48 122, 42 118, 38 112 Z" />
        {/* Buds */}
        <path d="M 36 96 C 30 86, 36 76, 42 84 C 46 90, 42 96, 36 96 Z" />
        <path d="M 114 176 C 122 170, 128 176, 122 182 C 118 184, 114 180, 114 176 Z" />
        {/* Sculpted Multi-Petal Peony Blossom */}
        <circle cx="52" cy="148" r="18" fill="#EFE2CE" />
        <path d="M 52 130 C 63 127, 71 138, 67 149 C 61 155, 46 153, 41 146 C 39 136, 45 131, 52 130 Z" fill="#F4E9D8" />
        <path d="M 37 148 C 33 139, 44 132, 52 139 C 56 146, 52 156, 42 158 C 36 156, 35 152, 37 148 Z" fill="#EDE0CB" />
        <path d="M 50 156 C 46 165, 59 169, 67 160 C 71 152, 64 144, 56 147 C 50 150, 48 153, 50 156 Z" fill="#F2E6D4" />
        <path d="M 46 141 C 50 137, 57 137, 60 142 C 62 147, 57 152, 51 151 C 46 150, 44 145, 46 141 Z" fill="#F6EDDF" />
        <circle cx="52" cy="146" r="5" fill="#E8D8BF" />
        <circle cx="50" cy="145" r="1" fill="#D9C5A9" />
        <circle cx="54" cy="145" r="1" fill="#D9C5A9" />
        <circle cx="52" cy="148" r="1" fill="#D9C5A9" />
      </g>

      {/* Lower-Right Blind-Embossed Anemone Blossom, Leaves & Buds */}
      <g filter="url(#blindDeboss)" fill="#EFE3CF" stroke="#DFCEB7" strokeWidth="0.75">
        {/* Sweeping stems */}
        <path
          d="M 304 208 C 284 188, 266 164, 250 138 M 292 204 C 266 200, 240 192, 214 176 M 274 166 C 282 144, 286 122, 282 104"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <path d="M 296 184 C 306 172, 302 156, 288 164 C 286 174, 290 182, 296 184 Z" />
        <path d="M 252 192 C 240 182, 224 184, 226 196 C 236 202, 246 198, 252 192 Z" />
        <path d="M 236 174 C 224 164, 210 168, 212 178 C 222 184, 232 180, 236 174 Z" />
        <path d="M 284 128 C 294 118, 292 106, 280 112 C 276 118, 278 126, 284 128 Z" />
        {/* Buds */}
        <path d="M 282 104 C 288 94, 282 84, 276 92 C 272 98, 276 104, 282 104 Z" />
        <path d="M 214 176 C 206 170, 200 176, 206 182 C 210 184, 214 180, 214 176 Z" />
        {/* 5-Petal Anemone Blossom */}
        <g transform="translate(262, 152)">
          <ellipse cx="0" cy="-12" rx="7" ry="10" fill="#F2E6D5" />
          <ellipse cx="11" cy="-3" rx="7" ry="10" transform="rotate(72 11 -3)" fill="#F1E5D3" />
          <ellipse cx="7" cy="10" rx="7" ry="10" transform="rotate(144 7 10)" fill="#EFE2CE" />
          <ellipse cx="-7" cy="10" rx="7" ry="10" transform="rotate(-144 -7 10)" fill="#F1E5D3" />
          <ellipse cx="-11" cy="-3" rx="7" ry="10" transform="rotate(-72 -11 -3)" fill="#F3E8D7" />
          <circle cx="0" cy="0" r="4.5" fill="#E8D8C0" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Screen 2: Tactile Luxury-Stationery Envelope Unboxing Screen.
 * Deep burgundy velvet with light sweep, 78%-width cotton-paper envelope with blind-embossed florals,
 * gold floral/paisley lined open flap, double-gold-bordered "S | A" card, wet burgundy wax seal,
 * upper-left baby's-breath sprig & 3 lower-right loose blossoms, "Opening..." and progress bar.
 */
export function Envelope({ onNext }) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState('opening'); // 'opening' | 'lifting'
  const timerRef = useRef(null);
  const { couple, screens } = INVITATION_CONFIG;
  const autoAdvanceMs = screens.envelope.autoAdvanceMs || 2500;

  useEffect(() => {
    const startMs = Math.max(1600, autoAdvanceMs);
    timerRef.current = setTimeout(() => {
      setStage('lifting');
      timerRef.current = setTimeout(() => {
        onNext();
      }, prefersReducedMotion ? 100 : 520);
    }, startMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [autoAdvanceMs, onNext, prefersReducedMotion]);

  const isLifting = stage === 'lifting';

  return (
    <section
      onClick={onNext}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNext();
        }
      }}
      aria-label="Opening wedding invitation envelope"
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none px-4"
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, #6b1220 0%, #440812 52%, #2a0509 100%)',
      }}
    >
      {/* Full-bleed Burgundy Velvet Photo */}
      <motion.img
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        src="/assets/velvet-burgundy-1-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* SVG Velvet Fabric Pile Noise Overlay */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.045] mix-blend-overlay pointer-events-none"
      >
        <filter id="velvetPile">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.95"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#velvetPile)" />
      </svg>

      {/* Slow Diagonal Light Sweep across Velvet */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-45%', '45%', '-45%'], opacity: [0.16, 0.28, 0.16] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-y-1/4 -left-1/2 w-[140%] pointer-events-none"
          style={{
            background:
              'linear-gradient(115deg, transparent 32%, rgba(255,215,190,0.14) 50%, transparent 68%)',
          }}
        />
      )}

      {/* Soft Darker Corner Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 38%, rgba(20,2,5,0.68) 100%)',
        }}
      />

      {/* Main Envelope & Botanical Props Assembly (78% screen width) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={
          isLifting && !prefersReducedMotion
            ? { opacity: 0, y: -16, scale: 1.04 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center w-full mt-5 md:mt-10"
      >
        {/* Subtle ±3px 6s idle floating container */}
        <motion.div
          animate={
            prefersReducedMotion || isLifting
              ? {}
              : { y: [-3, 3, -3] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-[78%] max-w-[335px] md:max-w-[365px] aspect-[320/220]"
        >
          {/* Upper-Left Baby's-Breath Sprig overlapping envelope edge & velvet */}
          <motion.img
            src="/assets/gypsophila-sprig-velvet.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -10, y: -6 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            alt=""
            aria-hidden="true"
            className="absolute -top-[42%] -left-[19%] w-[52%] object-contain -rotate-[12deg] z-[5] pointer-events-none drop-shadow-[6px_12px_14px_rgba(12,2,4,0.68)]"
          />

          {/* Three Loose Baby's-Breath Blossoms at lower-right above Opening text */}
          <motion.img
            src="/assets/blossom-1.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-[15%] right-[5%] w-[24px] h-[24px] object-contain z-[5] pointer-events-none drop-shadow-[2px_4px_4px_rgba(10,1,3,0.7)]"
          />
          <motion.img
            src="/assets/blossom-2.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-[22%] right-[14%] w-[20px] h-[20px] object-contain rotate-[32deg] z-[5] pointer-events-none drop-shadow-[2px_4px_4px_rgba(10,1,3,0.7)]"
          />
          <motion.img
            src="/assets/blossom-3.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-[26%] right-[3%] w-[21px] h-[21px] object-contain -rotate-[22deg] z-[5] pointer-events-none drop-shadow-[2px_4px_4px_rgba(10,1,3,0.7)]"
          />

          {/* Large Diffused + Tight Contact Shadow under Envelope */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[4px] z-[6] pointer-events-none"
            style={{
              boxShadow:
                '0 40px 70px rgba(0, 0, 0, 0.58), 0 12px 22px rgba(10, 1, 3, 0.6)',
            }}
          />

          {/* Open Top Flap with Gold Floral/Paisley Lining (#c9a45c on #ead9b5) */}
          <svg
            viewBox="0 0 320 132"
            aria-hidden="true"
            className="absolute -top-[58%] left-0 right-0 w-full h-[60%] z-[8] pointer-events-none drop-shadow-[0_-6px_16px_rgba(12,2,4,0.45)]"
          >
            <defs>
              <pattern
                id="goldPaisleyLining"
                width="56"
                height="56"
                patternUnits="userSpaceOnUse"
              >
                <rect width="56" height="56" fill="#EAD9B5" />
                {/* Ornate gold botanical floral & paisley damask motif */}
                <g fill="none" stroke="#B68B42" strokeWidth="1" strokeLinecap="round" opacity="0.9">
                  {/* 8-petal floral rosette */}
                  <path d="M28 12 C32 18, 32 24, 28 28 C24 24, 24 18, 28 12 Z" fill="#C9A45C" fillOpacity="0.32" />
                  <path d="M28 44 C32 38, 32 32, 28 28 C24 32, 24 38, 28 44 Z" fill="#C9A45C" fillOpacity="0.32" />
                  <path d="M12 28 C18 24, 24 24, 28 28 C24 32, 18 32, 12 28 Z" fill="#C9A45C" fillOpacity="0.32" />
                  <path d="M44 28 C38 24, 32 24, 28 28 C32 32, 38 32, 44 28 Z" fill="#C9A45C" fillOpacity="0.32" />
                  <path d="M17 17 C22 19, 25 23, 28 28 C23 25, 19 22, 17 17 Z" fill="#C9A45C" fillOpacity="0.22" />
                  <path d="M39 17 C37 22, 33 25, 28 28 C31 23, 34 19, 39 17 Z" fill="#C9A45C" fillOpacity="0.22" />
                  <path d="M17 39 C19 34, 23 31, 28 28 C25 33, 22 37, 17 39 Z" fill="#C9A45C" fillOpacity="0.22" />
                  <path d="M39 39 C34 37, 31 33, 28 28 C33 31, 37 34, 39 39 Z" fill="#C9A45C" fillOpacity="0.22" />
                  <circle cx="28" cy="28" r="2.8" fill="#A97F36" />
                  {/* Corner paisley & scrolling vine leaves */}
                  <path d="M3 10 C10 3, 18 7, 14 16 C10 19, 3 17, 3 10 Z" fill="#C9A45C" fillOpacity="0.24" />
                  <path d="M53 10 C46 3, 38 7, 42 16 C46 19, 53 17, 53 10 Z" fill="#C9A45C" fillOpacity="0.24" />
                  <path d="M3 46 C10 53, 18 49, 14 40 C10 37, 3 39, 3 46 Z" fill="#C9A45C" fillOpacity="0.24" />
                  <path d="M53 46 C46 53, 38 49, 42 40 C46 37, 53 39, 53 46 Z" fill="#C9A45C" fillOpacity="0.24" />
                  <path d="M0 28 Q9 16 14 21 M56 28 Q47 16 42 21 M28 0 Q18 10 21 15 M28 56 Q18 46 21 41" />
                </g>
              </pattern>
              <linearGradient id="flapDepth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
                <stop offset="75%" stopColor="#B89B74" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#5C4430" stopOpacity="0.24" />
              </linearGradient>
              <clipPath id="openFlapClip">
                <path d="M0,132 L320,132 L171,13 Q160,3 149,13 Z" />
              </clipPath>
            </defs>

            {/* Outer cream cotton flap rim */}
            <path
              d="M0,132 L320,132 L171,13 Q160,3 149,13 Z"
              fill="#F3E8D6"
              stroke="#D6C2AA"
              strokeWidth="1"
            />
            {/* Gold floral/paisley lining inset slightly from outer cream flap rim */}
            <path
              d="M12,132 L308,132 L169,19 Q160,11 151,19 Z"
              fill="url(#goldPaisleyLining)"
              stroke="#C9A45C"
              strokeOpacity="0.55"
              strokeWidth="0.7"
            />
            <path
              d="M0,132 L320,132 L171,13 Q160,3 149,13 Z"
              fill="url(#flapDepth)"
            />
          </svg>

          {/* Envelope Interior Back Wall */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[3px] bg-[#DCCBB5] overflow-hidden z-[9]"
          >
            <img
              src="/assets/cream-paper-texture-800.webp"
              decoding="async"
              alt=""
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#453124]/25 via-transparent to-transparent" />
          </div>

          {/* Rising Cream Invitation Card (#f7eedd) with Double Gold Border */}
          <motion.div
            initial={false}
            animate={{
              y: isLifting && !prefersReducedMotion ? '-42%' : '-24%',
              scale: isLifting && !prefersReducedMotion ? 1.04 : 1,
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 -translate-x-1/2 top-[6%] w-[76%] h-[84%] rounded-[2px] z-[14] shadow-[0_8px_24px_rgba(24,6,8,0.28)] overflow-hidden"
            style={{
              background: 'linear-gradient(165deg, #F8F0E0 0%, #F2E5D0 100%)',
            }}
          >
            {/* Paper Grain on Card */}
            <img
              src="/assets/cream-paper-texture-800.webp"
              decoding="async"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none"
            />
            {/* Thin Double Gold Border (1px outer, 1px inner offset 6px) */}
            <div
              aria-hidden="true"
              className="absolute inset-[5px] border border-[#C9A45C]/85 pointer-events-none"
            >
              <div className="absolute inset-[5px] border border-[#C9A45C]/65" />
            </div>

            {/* Card Monogram & Botanical Sprig */}
            <div className="relative z-10 w-full h-full flex flex-col items-center pt-[16%]">
              <div className="font-serif-display text-[30px] sm:text-[34px] font-normal tracking-[0.12em] text-[#6B0F1A] flex items-center gap-2 leading-none">
                <span>{couple.groomInitial}</span>
                <span className="font-extralight text-[#6B0F1A]/75">|</span>
                <span>{couple.brideInitial}</span>
              </div>
              <OliveLeafIcon className="w-12 h-7 text-[#6B0F1A]/85 mt-3" />
            </div>
          </motion.div>

          {/* Front Envelope Pocket Layer (#efe3cf to #f6ecda) with SVG Cotton Grain & Fold Shading */}
          <svg
            viewBox="0 0 320 220"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full z-[20] pointer-events-none drop-shadow-[0_-3px_8px_rgba(32,12,12,0.18)]"
          >
            <defs>
              <filter id="cottonGrain">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.88"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <linearGradient id="leftFoldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5EBDA" />
                <stop offset="100%" stopColor="#E6D5BE" />
              </linearGradient>
              <linearGradient id="rightFoldGrad" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F3E8D5" />
                <stop offset="100%" stopColor="#E2D0B7" />
              </linearGradient>
              <linearGradient id="bottomFoldGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#E9D8C0" />
                <stop offset="65%" stopColor="#F4EAD9" />
                <stop offset="100%" stopColor="#F8F0E2" />
              </linearGradient>
            </defs>

            {/* Side & bottom folds */}
            <polygon
              points="0,0 160,118 0,220"
              fill="url(#leftFoldGrad)"
              stroke="#CEB99E"
              strokeWidth="0.75"
            />
            <polygon
              points="320,0 160,118 320,220"
              fill="url(#rightFoldGrad)"
              stroke="#C9B397"
              strokeWidth="0.75"
            />
            <polygon
              points="0,220 160,108 320,220"
              fill="url(#bottomFoldGrad)"
              stroke="#C4AD91"
              strokeWidth="0.85"
            />

            {/* Subtle cotton grain overlay inside pocket bounds */}
            <rect
              width="320"
              height="220"
              filter="url(#cottonGrain)"
              opacity="0.075"
              style={{ mixBlendMode: 'multiply' }}
            />
          </svg>

          {/* Tone-on-Tone Blind-Embossed Corner Florals */}
          <BlindEmbossedEnvelopeFlorals />

          {/* Glossy Scalloped Red Wax Seal centered at junction (~20% width) */}
          <motion.div
            animate={
              isLifting
                ? { scale: 1.06, opacity: 0.2 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.35 }}
            className="absolute left-1/2 -translate-x-1/2 top-[39%] w-[21%] aspect-square z-[25] pointer-events-none"
          >
            <img
              src="/assets/wax-seal.svg"
              alt="Glossy burgundy wax seal"
              className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(24,4,6,0.5)]"
            />
            {isLifting && (
              <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full">
                <path
                  d="M32 10 L28 24 L35 32 L29 44 L33 56"
                  stroke="#220206"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            )}
          </motion.div>
        </motion.div>

        {/* "Opening..." & Synchronized 240px x 3px Progress Bar */}
        <div className="mt-11 md:mt-10 flex flex-col items-center">
          <p className="font-serif-display text-[24px] sm:text-[26px] md:text-[28px] tracking-[0.06em] text-[#F3E7D6] leading-none">
            {screens.envelope.openingLabel}
          </p>
          <div className="w-[240px] md:w-[280px] h-[3px] rounded-full bg-white/[0.18] overflow-hidden mt-4">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: prefersReducedMotion ? 0.1 : autoAdvanceMs / 1000,
                ease: 'linear',
              }}
              className="h-full rounded-full bg-[#F3E7D6] shadow-[0_0_10px_rgba(243,231,214,0.55)]"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
