import React, { useEffect, useId, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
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
 * Screen 2: Tactile 3D Wedding Envelope Unboxing Sequence.
 * Choreographs a smooth physical unsealing & opening motion when scrolled into view or
 * launched from Cover:
 * 1. Closed cream cotton envelope sealed with glossy scalloped wax seal.
 * 2. Hairline wax fracture & delicate unsealing shimmer.
 * 3. Real CSS 3D hinged flap (0deg -> +180deg) unfolding out toward the viewer to reveal
 *    its etched vintage gold botanical liner while expanding velvet compression shadow.
 * 4. Double-gold-bordered "S | A" card gliding upward out of the blind-embossed V-pocket.
 */
export function Envelope({ onNext, autoAdvanceToken = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const [replayCount, setReplayCount] = useState(0);
  const [stage, setStage] = useState('unboxing'); // 'unboxing' | 'lifting'
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.42 });
  const advanceTimerRef = useRef(null);
  const grainId = useId();
  const { couple, screens } = INVITATION_CONFIG;
  const openDurationSec = Math.max(2.85, (screens.envelope.autoAdvanceMs || 2500) / 1000);

  // Motion values driving the continuous 60fps physical rig
  const flapDeg = useMotionValue(prefersReducedMotion ? 180 : 0);
  const cardYPct = useMotionValue(prefersReducedMotion ? -17 : 45);
  const waxOpacity = useMotionValue(prefersReducedMotion ? 0 : 1);
  const waxScale = useMotionValue(1);
  const crackProgress = useMotionValue(prefersReducedMotion ? 1 : 0);
  const barProgress = useMotionValue(prefersReducedMotion ? 100 : 0);

  // Derived real-time 3D visibility, z-index handoff & dynamic shadows
  const flapZIndex = useTransform(flapDeg, (deg) => (deg >= 89 ? 8 : 24));
  const topVelvetShadowOpacity = useTransform(flapDeg, [45, 165], [0, 1]);
  const topVelvetShadowScale = useTransform(flapDeg, [45, 180], [0.45, 1]);
  const closedFlapShade = useTransform(
    flapDeg,
    [0, 88],
    ['brightness(0.92) contrast(1.04) sepia(0.08)', 'brightness(0.72) contrast(1.06) sepia(0.1)']
  );
  const openLinerShade = useTransform(
    flapDeg,
    [90, 180],
    ['brightness(0.76) contrast(1.04) sepia(0.08)', 'brightness(0.89) contrast(1.04) sepia(0.08)']
  );
  const cardTopTransform = useTransform(cardYPct, (v) => `${v}%`);
  const cardRiseScale = useTransform(cardYPct, [45, -17], [0.97, 1]);
  const barWidthPct = useTransform(barProgress, (v) => `${v}%`);
  const replayHintOpacity = useTransform(barProgress, [92, 100], [0, 0.72]);

  const hasStarted = isInView || autoAdvanceToken > 0 || replayCount > 0;

  useEffect(() => {
    if (!hasStarted) return undefined;

    if (prefersReducedMotion) {
      flapDeg.set(180);
      cardYPct.set(-17);
      waxOpacity.set(0);
      waxScale.set(1);
      crackProgress.set(1);
      barProgress.set(100);
      return undefined;
    }

    // Reset neatly to sealed start state
    flapDeg.set(0);
    cardYPct.set(45);
    waxOpacity.set(1);
    waxScale.set(1);
    crackProgress.set(0);
    barProgress.set(0);

    const anims = [
      // Synchronized subtle progress line
      animate(barProgress, 100, {
        duration: openDurationSec,
        ease: 'linear',
      }),
      // Phase 1: Hairline crack fractures across glossy wax seal
      animate(crackProgress, 1, {
        delay: 0.2,
        duration: 0.38,
        ease: [0.22, 1, 0.36, 1],
      }),
      // Wax seal pops slightly & detaches cleanly to release flap tip
      animate(waxScale, [1, 1.09, 0.88], {
        delay: 0.48,
        duration: 0.36,
        times: [0, 0.45, 1],
        ease: 'easeOut',
      }),
      animate(waxOpacity, 0, {
        delay: 0.56,
        duration: 0.28,
        ease: 'easeOut',
      }),
      // Phase 2: Heavy cotton flap unfolds smoothly through 3D space (0deg -> +180deg)
      animate(flapDeg, 180, {
        delay: 0.66,
        duration: 1.25,
        ease: [0.42, 0, 0.2, 1],
      }),
      // Phase 3: Cream gold-bordered invitation card glides smoothly up out of pocket
      animate(cardYPct, -17, {
        delay: 1.56,
        duration: 1.24,
        ease: [0.22, 1, 0.36, 1],
      }),
    ];

    return () => {
      anims.forEach((ctrl) => ctrl.stop());
    };
  }, [
    autoAdvanceToken,
    barProgress,
    cardYPct,
    crackProgress,
    flapDeg,
    hasStarted,
    openDurationSec,
    prefersReducedMotion,
    replayCount,
    waxOpacity,
    waxScale,
  ]);

  // Auto-advance cleanly into Bismillah ONLY when launched via Cover ("Tap to Open")
  useEffect(() => {
    if (!autoAdvanceToken) return undefined;

    const settleMs = prefersReducedMotion ? 180 : Math.round(openDurationSec * 1000 + 260);
    advanceTimerRef.current = setTimeout(() => {
      setStage('lifting');
      advanceTimerRef.current = setTimeout(() => {
        setStage('unboxing');
        onNext?.();
      }, prefersReducedMotion ? 100 : 480);
    }, settleMs);

    return () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    };
  }, [autoAdvanceToken, onNext, openDurationSec, prefersReducedMotion]);

  const isLifting = stage === 'lifting';

  const handleEnvelopeTap = (e) => {
    // Allow replaying the physical opening animation on tap when desired,
    // or advance smoothly when user clicks the revealed card area
    if (e.target.closest?.('[data-replay-envelope]')) {
      e.stopPropagation();
      setStage('unboxing');
      setReplayCount((c) => c + 1);
      return;
    }
    onNext?.();
  };

  return (
    <section
      ref={sectionRef}
      onClick={handleEnvelopeTap}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNext?.();
        }
      }}
      aria-label="Opening wedding invitation envelope"
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none px-4 bg-transparent"
    >
      {/* Full-bleed Widescreen/Portrait Velvet Backdrop + Lighting, bottom-feathered into Bismillah cotton paper */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-burgundy-velvet-fallback"
        style={{
          maskImage:
            'linear-gradient(to bottom, black 0%, black 75%, rgba(0,0,0,0.65) 85%, rgba(0,0,0,0.22) 94%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black 75%, rgba(0,0,0,0.65) 85%, rgba(0,0,0,0.22) 94%, transparent 100%)',
        }}
      >
        <VelvetBackdrop variant={1} showGlow topFade />
      </div>

      {/* Main Envelope & Botanical Props Assembly */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center w-full mt-5 md:mt-10 lg:mt-14"
      >
        <motion.div
          animate={
            isLifting && !prefersReducedMotion
              ? { opacity: 0, y: -16, scale: 1.03 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center w-full"
        >
        {/* 3D Perspective Container for the Hinged Cotton Envelope (NO filter or overflow-hidden on this wrapper!) */}
        <div
          className="relative w-[78%] max-w-[335px] md:max-w-[365px] lg:max-w-none lg:w-[clamp(360px,28vw,490px)] aspect-[320/220]"
          style={{ perspective: '1200px' }}
        >
          {/* Base Velvet Pocket Shadow under Envelope Body */}
          <div
            aria-hidden="true"
            className="absolute -inset-x-[12%] -bottom-[18%] -top-[10%] z-[4] pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 52% 62%, rgba(8, 1, 2, 0.92) 0%, rgba(16, 2, 5, 0.72) 44%, rgba(28, 4, 8, 0.3) 64%, transparent 78%)',
              filter: 'blur(12px)',
            }}
          />

          {/* Dynamic Upper Velvet Shadow expanding cleanly behind Opening Top Flap */}
          <motion.div
            aria-hidden="true"
            className="absolute -inset-x-[10%] -top-[65%] bottom-[45%] z-[4] pointer-events-none origin-bottom"
            style={{
              opacity: topVelvetShadowOpacity,
              scaleY: topVelvetShadowScale,
              background:
                'radial-gradient(ellipse at 52% 72%, rgba(8, 1, 2, 0.90) 0%, rgba(16, 2, 5, 0.68) 46%, transparent 76%)',
              filter: 'blur(13px)',
            }}
          />

          {/* Tight Directional Contact Shadow under Body */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-[6px] translate-y-[10px] rounded-[3px] z-[6] pointer-events-none"
            style={{
              background: 'rgba(10, 1, 3, 0.85)',
              filter: 'blur(14px)',
            }}
          />

          {/* Upper-Left Crisp Baby's-Breath Sprig nestled into the Velvet trough */}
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

          {/* Three Loose Baby's-Breath Blossoms resting on lower-right velvet fold */}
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

          {/* 3D HINGED ENVELOPE FLAP (rotates cleanly 0deg closed -> +180deg open upward around top edge) */}
          <motion.div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[60%] pointer-events-none"
            style={{
              zIndex: flapZIndex,
              rotateX: flapDeg,
              transformOrigin: '50% 0%',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* OUTER CLOSED PAPER FACE (visible when 0deg .. 89deg) */}
            <motion.div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                filter: closedFlapShade,
              }}
            >
              <svg
                viewBox="0 0 320 132"
                className="w-full h-full block drop-shadow-[0_6px_12px_rgba(24,5,9,0.34)]"
              >
                <defs>
                  <linearGradient id={`${grainId}-closedFlap`} x1="0" y1="0" x2="0.15" y2="1">
                    <stop offset="0%" stopColor="#F2E6D3" />
                    <stop offset="68%" stopColor="#E7D6BE" />
                    <stop offset="100%" stopColor="#D7C2A6" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,0 L320,0 L171,118 Q160,128 149,118 Z"
                  fill={`url(#${grainId}-closedFlap)`}
                  stroke="#B59D80"
                  strokeWidth="0.95"
                />
                {/* Crisp subtle blind-embossed crease rim inside pointed closed flap */}
                <path
                  d="M14,6 L306,6 L168,111 Q160,118 152,111 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.48)"
                  strokeWidth="0.8"
                />
              </svg>
            </motion.div>

            {/* INNER BOTANICAL GOLD LINER FACE (pre-rotated 180deg, revealed upright at +180deg!) */}
            <motion.div
              className="absolute inset-0"
              style={{
                transform: 'rotateX(180deg)',
                transformOrigin: '50% 50%',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                filter: openLinerShade,
              }}
            >
              <svg
                viewBox="0 0 320 132"
                className="w-full h-full block drop-shadow-[8px_12px_16px_rgba(10,1,3,0.72)]"
              >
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
            </motion.div>
          </motion.div>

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

          {/* Slot Mask Container ensuring Card stays strictly inside lower envelope bounds while closed */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -top-[68%] overflow-hidden pointer-events-none z-[14]"
          >
            {/* Rising Cream Invitation Card (#f7eedd) with Double Gold Border & Warm Key Shading */}
            <motion.div
              style={{
                y: cardTopTransform,
                scale: cardRiseScale,
                background:
                  'linear-gradient(148deg, #EFE2CE 0%, #E7D5BC 60%, #DBC5A7 100%)',
              }}
              className="absolute left-1/2 -translate-x-1/2 bottom-[9.5%] w-[76%] h-[50%] rounded-[2px] shadow-[0_10px_24px_rgba(20,4,8,0.42)] overflow-hidden"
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
                  boxShadow:
                    'inset -6px 0 14px rgba(58,18,24,0.16), inset 6px 0 12px rgba(72,44,32,0.1)',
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
          </div>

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
              <filter id={`${grainId}-cottonGrain`}>
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.88"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <linearGradient id={`${grainId}-leftFold`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EFE1CD" />
                <stop offset="100%" stopColor="#DECBAE" />
              </linearGradient>
              <linearGradient id={`${grainId}-rightFold`} x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E6D5BD" />
                <stop offset="100%" stopColor="#D4BEA0" />
              </linearGradient>
              <linearGradient id={`${grainId}-bottomFold`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#D7C2A5" />
                <stop offset="65%" stopColor="#E9D9C3" />
                <stop offset="100%" stopColor="#F0E3CF" />
              </linearGradient>
            </defs>

            <polygon
              points="0,0 160,118 0,220"
              fill={`url(#${grainId}-leftFold)`}
              stroke="#BFA88B"
              strokeWidth="0.75"
            />
            <polygon
              points="320,0 160,118 320,220"
              fill={`url(#${grainId}-rightFold)`}
              stroke="#B59D80"
              strokeWidth="0.75"
            />
            <polygon
              points="0,220 160,108 320,220"
              fill={`url(#${grainId}-bottomFold)`}
              stroke="#B59D80"
              strokeWidth="0.85"
            />

            <rect
              width="320"
              height="220"
              filter={`url(#${grainId}-cottonGrain)`}
              opacity="0.085"
              style={{ mixBlendMode: 'multiply' }}
            />
          </svg>

          {/* Tone-on-Tone Blind-Embossed Corner Florals */}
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

          {/* Glossy Scalloped Wax Seal — sits on Flap Tip while Sealed, cracks & detaches smoothly to Unseal */}
          <motion.div
            style={{
              opacity: waxOpacity,
              scale: waxScale,
            }}
            className="absolute left-1/2 -translate-x-1/2 top-[41%] w-[21%] aspect-square z-[26] pointer-events-none"
          >
            <img
              src="/assets/wax-seal.svg"
              alt="Glossy burgundy wax seal"
              className="w-full h-full object-contain drop-shadow-[4px_8px_10px_rgba(16,2,4,0.72)]"
            />
            {/* Animated hairline fracture drawn across seal as it releases */}
            <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full">
              <motion.path
                d="M33 8 L28 23 L36 32 L29 45 L34 57"
                stroke="#220206"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
                style={{ pathLength: crackProgress }}
              />
            </svg>
          </motion.div>
        </div>

        {/* "Opening..." + Synchronized Progress Bar + Subtle Replay Action */}
        <div className="mt-11 md:mt-10 lg:mt-12 flex flex-col items-center">
          <p className="font-serif-display text-[24px] sm:text-[26px] md:text-[28px] lg:text-[clamp(26px,2vw,34px)] tracking-[0.06em] text-[#F3E7D6] leading-none">
            {screens.envelope.openingLabel}
          </p>
          <div className="w-[240px] md:w-[280px] lg:w-[clamp(260px,20vw,360px)] h-[3px] rounded-full bg-white/[0.18] overflow-hidden mt-4">
            <motion.div
              style={{ width: barWidthPct }}
              className="h-full rounded-full bg-[#F3E7D6] shadow-[0_0_10px_rgba(243,231,214,0.55)]"
            />
          </div>
          <motion.button
            type="button"
            data-replay-envelope="true"
            style={{ opacity: replayHintOpacity }}
            className="mt-3 font-caps text-[10px] tracking-[0.26em] text-[#E6D6C9] hover:text-white transition-colors uppercase"
          >
            Replay Opening
          </motion.button>
        </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
