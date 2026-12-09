import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';

/**
 * Tactile 3D cotton-paper blind-embossed botanical reliefs for the lower-left and
 * lower-right corners of the envelope pocket, clipped cleanly to the V-pocket boundary.
 */
function BlindEmbossedEnvelopeFlorals() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-[21] pointer-events-none overflow-hidden rounded-[3px]"
      style={{
        clipPath: 'polygon(0% 0%, 50% 53.6%, 100% 0%, 100% 100%, 0% 100%)',
      }}
    >
      <img
        src="/assets/envelope-emboss-left.webp"
        decoding="async"
        alt=""
        className="absolute -left-[4%] -bottom-[6%] w-[56%] h-[88%] object-contain object-left-bottom opacity-95 mix-blend-multiply"
      />
      <img
        src="/assets/envelope-emboss-right.webp"
        decoding="async"
        alt=""
        className="absolute -right-[4%] -bottom-[6%] w-[54%] h-[86%] object-contain object-right-bottom opacity-95 mix-blend-multiply"
      />
    </div>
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
          {/* Upper-Left Crisp Baby's-Breath Sprig overlapping envelope edge & velvet */}
          <motion.img
            src="/assets/gypsophila-sprig-velvet.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -10, y: -6 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            alt=""
            aria-hidden="true"
            className="absolute -top-[34%] -left-[22%] w-[52%] object-contain -rotate-[14deg] z-[7] pointer-events-none drop-shadow-[6px_12px_14px_rgba(12,2,4,0.68)]"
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
            className="absolute -bottom-[15%] right-[5%] w-[26px] h-[26px] object-contain z-[5] pointer-events-none drop-shadow-[2px_4px_4px_rgba(10,1,3,0.72)]"
          />
          <motion.img
            src="/assets/blossom-2.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-[22%] right-[14%] w-[21px] h-[21px] object-contain rotate-[32deg] z-[5] pointer-events-none drop-shadow-[2px_4px_4px_rgba(10,1,3,0.72)]"
          />
          <motion.img
            src="/assets/blossom-3.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-[26%] right-[3%] w-[22px] h-[22px] object-contain -rotate-[22deg] z-[5] pointer-events-none drop-shadow-[2px_4px_4px_rgba(10,1,3,0.72)]"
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

          {/* Open Top Flap with Vintage Etched Gold Botanical Floral Lining */}
          <div
            aria-hidden="true"
            className="absolute -top-[58%] left-0 right-0 w-full h-[60%] z-[8] pointer-events-none drop-shadow-[0_-6px_16px_rgba(12,2,4,0.45)]"
          >
            <svg viewBox="0 0 320 132" className="w-full h-full block">
              <defs>
                <linearGradient id="flapDepth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
                  <stop offset="72%" stopColor="#B89B74" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#5C4430" stopOpacity="0.24" />
                </linearGradient>
              </defs>
              {/* Outer cream cotton flap rim */}
              <path
                d="M0,132 L320,132 L171,13 Q160,3 149,13 Z"
                fill="#F3E8D6"
                stroke="#D6C2AA"
                strokeWidth="1"
              />
            </svg>

            {/* Clipped Vintage Botanical Gold Liner Image */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: 'polygon(3.75% 100%, 47.2% 14%, 50% 9%, 52.8% 14%, 96.25% 100%)',
              }}
            >
              <img
                src="/assets/envelope-flap-lining.webp"
                decoding="async"
                alt=""
                className="w-full h-full object-cover object-center opacity-95"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(184,155,116,0.06) 72%, rgba(92,68,48,0.22) 100%)',
                }}
              />
            </div>
          </div>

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
