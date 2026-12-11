import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';
import { VelvetBackdrop } from '../common/VelvetBackdrop';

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
export function Envelope({ onNext, autoAdvanceToken = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState('opening'); // 'opening' | 'lifting'
  const timerRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.45 });
  const { couple, screens } = INVITATION_CONFIG;
  const autoAdvanceMs = screens.envelope.autoAdvanceMs || 2500;

  useEffect(() => {
    if (!autoAdvanceToken) return undefined;
    const startMs = Math.max(1600, autoAdvanceMs);
    timerRef.current = setTimeout(() => {
      setStage('lifting');
      timerRef.current = setTimeout(() => {
        setStage('opening');
        onNext?.();
      }, prefersReducedMotion ? 100 : 520);
    }, startMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [autoAdvanceMs, autoAdvanceToken, onNext, prefersReducedMotion]);

  const isLifting = stage === 'lifting';

  return (
    <section
      ref={sectionRef}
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
      {/* Full-bleed Widescreen/Portrait Velvet Backdrop + Lighting + 20s Sweep */}
      <VelvetBackdrop variant={1} showGlow topFade />

      {/* Main Envelope & Botanical Props Assembly (scales smoothly from phone to 1440/1920+) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={
          isLifting && !prefersReducedMotion
            ? { opacity: 0, y: -16, scale: 1.04 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center w-full mt-5 md:mt-10 lg:mt-14"
      >
        {/* Grounded Envelope Container nestled directly into Velvet Folds (light key from upper-left) */}
        <div
          className="relative w-[78%] max-w-[335px] md:max-w-[365px] lg:max-w-none lg:w-[clamp(360px,28vw,490px)] aspect-[320/220]"
        >
          {/* Deep Crushed-Velvet Compression Pocket Shadow beneath Envelope & Open Flap */}
          <div
            aria-hidden="true"
            className="absolute -inset-x-[12%] -bottom-[18%] -top-[62%] z-[4] pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 52% 62%, rgba(8, 1, 2, 0.94) 0%, rgba(16, 2, 5, 0.78) 44%, rgba(28, 4, 8, 0.36) 64%, transparent 78%)',
              filter: 'blur(12px)',
            }}
          />

          {/* Tight Offset Contact Shadow under Rectangular Body & Pointed Flap (cast down-right) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-[6px] translate-y-[10px] rounded-[3px] z-[6] pointer-events-none"
            style={{
              background: 'rgba(10, 1, 3, 0.85)',
              filter: 'blur(14px)',
            }}
          />

          {/* Upper-Left Crisp Baby's-Breath Sprig nestled into the Velvet trough with matched warm exposure */}
          <motion.img
            src="/assets/gypsophila-sprig-velvet.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -10, y: -6 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            alt=""
            aria-hidden="true"
            className="absolute -top-[34%] -left-[22%] w-[52%] object-contain -rotate-[14deg] z-[7] pointer-events-none brightness-[0.84] contrast-[1.08] sepia-[0.12] drop-shadow-[8px_14px_12px_rgba(8,1,3,0.88)]"
          />

          {/* Three Loose Baby's-Breath Blossoms resting on lower-right velvet fold with matched lighting */}
          <motion.img
            src="/assets/blossom-1.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-[15%] right-[5%] w-[26px] h-[26px] object-contain z-[5] pointer-events-none brightness-[0.82] contrast-[1.06] sepia-[0.12] drop-shadow-[3px_6px_5px_rgba(8,1,2,0.88)]"
          />
          <motion.img
            src="/assets/blossom-2.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-[22%] right-[14%] w-[21px] h-[21px] object-contain rotate-[32deg] z-[5] pointer-events-none brightness-[0.82] contrast-[1.06] sepia-[0.12] drop-shadow-[3px_6px_5px_rgba(8,1,2,0.88)]"
          />
          <motion.img
            src="/assets/blossom-3.webp"
            decoding="async"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-[26%] right-[3%] w-[22px] h-[22px] object-contain -rotate-[22deg] z-[5] pointer-events-none brightness-[0.82] contrast-[1.06] sepia-[0.12] drop-shadow-[3px_6px_5px_rgba(8,1,2,0.88)]"
          />

          {/* Open Top Flap with Vintage Etched Gold Botanical Floral Lining (cast shadow onto cloth) */}
          <div
            aria-hidden="true"
            className="absolute -top-[58%] left-0 right-0 w-full h-[60%] z-[8] pointer-events-none"
            style={{
              filter:
                'brightness(0.89) contrast(1.04) sepia(0.08) drop-shadow(8px 12px 16px rgba(10, 1, 3, 0.78))',
            }}
          >
            <svg viewBox="0 0 320 132" className="w-full h-full block">
              <path
                d="M0,132 L320,132 L171,13 Q160,3 149,13 Z"
                fill="#EDE0CB"
                stroke="#B89B82"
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
                    'linear-gradient(155deg, rgba(255,244,226,0.06) 0%, rgba(160,126,92,0.14) 68%, rgba(56,16,22,0.34) 100%)',
                }}
              />
            </div>
          </div>

          {/* Envelope Interior Back Wall */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[3px] bg-[#CDB89E] overflow-hidden z-[9]"
          >
            <img
              src="/assets/cream-paper-texture-800.webp"
              decoding="async"
              alt=""
              className="w-full h-full object-cover opacity-80 brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#2A090F]/38 via-transparent to-transparent" />
          </div>

          {/* Rising Cream Invitation Card (#f7eedd) with Double Gold Border & Warm Key Shading */}
          <motion.div
            initial={false}
            animate={{
              y: isLifting && !prefersReducedMotion ? '-42%' : '-24%',
              scale: isLifting && !prefersReducedMotion ? 1.04 : 1,
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 -translate-x-1/2 top-[6%] w-[76%] h-[84%] rounded-[2px] z-[14] shadow-[0_10px_24px_rgba(20,4,8,0.42)] overflow-hidden"
            style={{
              background: 'linear-gradient(148deg, #EFE2CE 0%, #E7D5BC 60%, #DBC5A7 100%)',
            }}
          >
            {/* Paper Grain on Card */}
            <img
              src="/assets/cream-paper-texture-800.webp"
              decoding="async"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-75 pointer-events-none"
            />
            {/* Thin Double Gold Border */}
            <div
              aria-hidden="true"
              className="absolute inset-[5px] border border-[#B89048]/85 pointer-events-none"
            >
              <div className="absolute inset-[5px] border border-[#B89048]/65" />
            </div>

            {/* Subtle Edge Contact Occlusion from Inner Envelope Walls */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                boxShadow: 'inset -6px 0 14px rgba(58,18,24,0.16), inset 6px 0 12px rgba(72,44,32,0.1)',
              }}
            />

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

          {/* Front Envelope Pocket Layer — Tuned Warm Exposure + Directional Fold Falloff */}
          <svg
            viewBox="0 0 320 220"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full z-[20] pointer-events-none"
            style={{
              filter:
                'brightness(0.90) contrast(1.05) sepia(0.08) drop-shadow(8px 14px 18px rgba(8, 1, 3, 0.78)) drop-shadow(2px 4px 6px rgba(16, 2, 5, 0.72))',
            }}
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
                <stop offset="0%" stopColor="#EFE1CD" />
                <stop offset="100%" stopColor="#DECBAE" />
              </linearGradient>
              <linearGradient id="rightFoldGrad" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E6D5BD" />
                <stop offset="100%" stopColor="#D4BEA0" />
              </linearGradient>
              <linearGradient id="bottomFoldGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#D7C2A5" />
                <stop offset="65%" stopColor="#E9D9C3" />
                <stop offset="100%" stopColor="#F0E3CF" />
              </linearGradient>
            </defs>

            {/* Side & bottom folds */}
            <polygon
              points="0,0 160,118 0,220"
              fill="url(#leftFoldGrad)"
              stroke="#BFA88B"
              strokeWidth="0.75"
            />
            <polygon
              points="320,0 160,118 320,220"
              fill="url(#rightFoldGrad)"
              stroke="#B59D80"
              strokeWidth="0.75"
            />
            <polygon
              points="0,220 160,108 320,220"
              fill="url(#bottomFoldGrad)"
              stroke="#B59D80"
              strokeWidth="0.85"
            />

            {/* Subtle cotton grain overlay inside pocket bounds */}
            <rect
              width="320"
              height="220"
              filter="url(#cottonGrain)"
              opacity="0.085"
              style={{ mixBlendMode: 'multiply' }}
            />
          </svg>

          {/* Tone-on-Tone Blind-Embossed Corner Florals (matched to warm cloth ambiance) */}
          <div className="absolute inset-0 z-[21] pointer-events-none brightness-[0.90] contrast-[1.06] sepia-[0.08]">
            <BlindEmbossedEnvelopeFlorals />
          </div>

          {/* Warm Directional Room Shading & Crimson Velvet Bounce-Light Rim over Envelope Front */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[2px] z-[22] pointer-events-none"
            style={{
              clipPath: 'polygon(0% 0%, 50% 53.6%, 100% 0%, 100% 100%, 0% 100%)',
              WebkitClipPath: 'polygon(0% 0%, 50% 53.6%, 100% 0%, 100% 100%, 0% 100%)',
              background:
                'linear-gradient(135deg, rgba(255,246,232,0.06) 0%, transparent 48%, rgba(52,8,14,0.22) 100%)',
              boxShadow:
                'inset 0 0 18px rgba(74, 12, 20, 0.24), inset -4px -6px 14px rgba(42, 6, 12, 0.26)',
            }}
          />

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
              className="w-full h-full object-contain drop-shadow-[4px_8px_10px_rgba(16,2,4,0.72)]"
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
        </div>

        {/* "Opening..." & Synchronized Progress Bar */}
        <div className="mt-11 md:mt-10 lg:mt-12 flex flex-col items-center">
          <p className="font-serif-display text-[24px] sm:text-[26px] md:text-[28px] lg:text-[clamp(26px,2vw,34px)] tracking-[0.06em] text-[#F3E7D6] leading-none">
            {screens.envelope.openingLabel}
          </p>
          <div className="w-[240px] md:w-[280px] lg:w-[clamp(260px,20vw,360px)] h-[3px] rounded-full bg-white/[0.18] overflow-hidden mt-4">
            <motion.div
              key={autoAdvanceToken}
              initial={{ width: '0%' }}
              animate={{ width: isInView || autoAdvanceToken > 0 ? '100%' : '0%' }}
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
