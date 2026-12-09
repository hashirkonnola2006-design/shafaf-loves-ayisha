import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';

/**
 * Screen 2: Handcrafted Cotton-Paper Envelope Opening sequence.
 * Quiet matte burgundy background, large cotton-textured envelope, rounded open flap,
 * rising "S | A" + olive-branch card, embossed burgundy wax seal, and "Opening..." progress bar.
 */
export function Envelope({ onNext }) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState('idle'); // 'idle' | 'cracking' | 'opening'
  const timerRef = useRef(null);
  const startedRef = useRef(false);
  const { couple, screens } = INVITATION_CONFIG;
  const autoAdvanceMs = screens.envelope.autoAdvanceMs || 2500;

  const triggerOpenSequence = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setStage('cracking');

    const crackDelay = prefersReducedMotion ? 50 : 280;
    timerRef.current = setTimeout(() => {
      setStage('opening');
      timerRef.current = setTimeout(() => {
        onNext();
      }, autoAdvanceMs);
    }, crackDelay);
  };

  useEffect(() => {
    // Begin the mail-opening choreography right after entering Screen 2
    const autoStart = setTimeout(() => {
      triggerOpenSequence();
    }, prefersReducedMotion ? 100 : 380);

    return () => {
      clearTimeout(autoStart);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isOpened = stage === 'opening';
  const isCracked = stage === 'cracking' || stage === 'opening';

  return (
    <section
      onClick={triggerOpenSequence}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerOpenSequence();
        }
      }}
      aria-label="Envelope with wax seal opening invitation."
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none px-5"
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, #52101C 0%, #3E0B14 55%, #2D060D 100%)',
      }}
    >
      {/* Subtle quiet velvet micro-grain */}
      <img
        src="/assets/velvet-burgundy-1-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-soft-light pointer-events-none"
      />

      {/* Envelope Assembly */}
      <motion.div
        animate={{ y: isOpened && !prefersReducedMotion ? 22 : 0 }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center mt-2"
      >
        <div
          className="relative w-[318px] h-[228px]"
          style={{ perspective: '1100px' }}
        >
          {/* 3D Rounded-Apex Top Flap */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              rotateX: isOpened ? 180 : 0,
              zIndex: isOpened ? 4 : 26,
            }}
            transition={{
              duration: prefersReducedMotion ? 0.05 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            className="absolute top-0 left-0 right-0 h-[126px] pointer-events-none"
          >
            {/* Closed front face of top flap */}
            <svg
              viewBox="0 0 318 126"
              className="w-full h-full drop-shadow-[0_6px_14px_rgba(20,3,7,0.34)]"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <defs>
                <pattern
                  id="cottonFront"
                  patternUnits="userSpaceOnUse"
                  width="320"
                  height="320"
                >
                  <image
                    href="/assets/cream-paper-texture-800.webp"
                    width="320"
                    height="320"
                    preserveAspectRatio="xMidYMid slice"
                  />
                </pattern>
                <linearGradient id="flapShadeFront" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#8C7362" stopOpacity="0.16" />
                </linearGradient>
              </defs>
              <path
                d="M0,0 L318,0 L166,118 Q159,124 152,118 Z"
                fill="url(#cottonFront)"
                stroke="#CEBCA9"
                strokeWidth="0.9"
              />
              <path
                d="M0,0 L318,0 L166,118 Q159,124 152,118 Z"
                fill="url(#flapShadeFront)"
              />
            </svg>

            {/* Open inner face of top flap (rounded apex pointing UPWARD) */}
            <svg
              viewBox="0 0 318 126"
              className="absolute inset-0 w-full h-full drop-shadow-[0_-6px_16px_rgba(18,3,6,0.35)]"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateX(180deg)',
              }}
            >
              <defs>
                <pattern
                  id="cottonInner"
                  patternUnits="userSpaceOnUse"
                  width="320"
                  height="320"
                >
                  <image
                    href="/assets/cream-paper-texture-800.webp"
                    width="320"
                    height="320"
                    preserveAspectRatio="xMidYMid slice"
                  />
                </pattern>
                <linearGradient id="flapShadeInner" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
                  <stop offset="70%" stopColor="#C7B29F" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#6D5343" stopOpacity="0.28" />
                </linearGradient>
              </defs>
              <path
                d="M0,126 L318,126 L166,8 Q159,2 152,8 Z"
                fill="url(#cottonInner)"
                stroke="#CBB7A4"
                strokeWidth="0.9"
              />
              <path
                d="M0,126 L318,126 L166,8 Q159,2 152,8 Z"
                fill="url(#flapShadeInner)"
              />
            </svg>
          </motion.div>

          {/* Envelope Interior Back Wall */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[4px] bg-[#D6C4B3] shadow-[0_26px_55px_rgba(10,1,4,0.68)] overflow-hidden z-0"
          >
            <img
              src="/assets/cream-paper-texture-800.webp"
              alt=""
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#3A0C16]/18 via-transparent to-transparent" />
          </div>

          {/* Rising Inner Handmade Cotton Card */}
          <motion.div
            initial={false}
            animate={{
              y: isOpened ? -68 : 14,
              scale: isOpened ? 1 : 0.96,
              opacity: isOpened ? 1 : 0.92,
            }}
            transition={{
              delay: isOpened && !prefersReducedMotion ? 0.2 : 0,
              duration: prefersReducedMotion ? 0.05 : 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-1/2 -translate-x-1/2 top-[16px] w-[242px] h-[176px] rounded-[2px] z-10 shadow-[0_8px_28px_rgba(24,5,10,0.34)] overflow-hidden border border-[#DFCFC0]"
            style={{
              background:
                'linear-gradient(165deg, #F5ECE3 0%, #EADCD0 100%)',
            }}
          >
            <img
              src="/assets/cream-paper-texture-800.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none"
            />
            <div className="relative z-10 w-full h-full flex flex-col items-center pt-7">
              <div className="font-serif-display text-[30px] font-normal tracking-[0.14em] text-[#4E0E1A] flex items-center gap-2">
                <span>{couple.groomInitial}</span>
                <span className="font-extralight text-[#5A1220]/70">|</span>
                <span>{couple.brideInitial}</span>
              </div>
              <OliveLeafIcon className="w-12 h-7 text-[#4E0E1A]/85 mt-2.5" />
            </div>
          </motion.div>

          {/* Front Envelope Pocket Layer (cotton-textured side + bottom folds) */}
          <svg
            viewBox="0 0 318 228"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full z-20 pointer-events-none drop-shadow-[0_-2px_6px_rgba(32,6,12,0.16)]"
          >
            <defs>
              <pattern
                id="cottonPocket"
                patternUnits="userSpaceOnUse"
                width="320"
                height="320"
              >
                <image
                  href="/assets/cream-paper-texture-800.webp"
                  width="320"
                  height="320"
                  preserveAspectRatio="xMidYMid slice"
                />
              </pattern>
              <linearGradient id="shadeLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#8A7060" stopOpacity="0.16" />
              </linearGradient>
              <linearGradient id="shadeRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#7C6252" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="shadeBottom" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#9B8170" stopOpacity="0.12" />
                <stop offset="75%" stopColor="#FFFFFF" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.22" />
              </linearGradient>
            </defs>

            {/* Left pocket fold */}
            <polygon points="0,0 159,122 0,228" fill="url(#cottonPocket)" />
            <polygon
              points="0,0 159,122 0,228"
              fill="url(#shadeLeft)"
              stroke="#CCB9A7"
              strokeWidth="0.8"
            />

            {/* Right pocket fold */}
            <polygon points="318,0 159,122 318,228" fill="url(#cottonPocket)" />
            <polygon
              points="318,0 159,122 318,228"
              fill="url(#shadeRight)"
              stroke="#CCB9A7"
              strokeWidth="0.8"
            />

            {/* Bottom pocket fold */}
            <polygon points="0,228 159,112 318,228" fill="url(#cottonPocket)" />
            <polygon
              points="0,228 159,112 318,228"
              fill="url(#shadeBottom)"
              stroke="#C5B09C"
              strokeWidth="0.9"
            />
          </svg>

          {/* Large Embossed Burgundy Wax Seal */}
          <motion.div
            initial={false}
            animate={{
              y: isOpened ? 4 : 0,
              scale:
                stage === 'cracking'
                  ? [1, 0.94, 1.06]
                  : 1,
            }}
            transition={{
              duration: prefersReducedMotion ? 0.05 : 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-1/2 -translate-x-1/2 top-[92px] w-[74px] h-[74px] z-30 pointer-events-none"
          >
            <img
              src="/assets/wax-seal.svg"
              alt="Burgundy wax seal"
              className="w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(20,3,7,0.48)]"
            />

            {/* Subtle crack overlay on tap/open */}
            {isCracked && (
              <motion.svg
                initial={{ opacity: 0, pathLength: 0 }}
                animate={{ opacity: 0.72, pathLength: 1 }}
                transition={{ duration: 0.25 }}
                viewBox="0 0 74 74"
                className="absolute inset-0 w-full h-full"
              >
                <path
                  d="M37 13 L34 25 L39 33 L35 45 L38 60 M39 33 L49 38"
                  stroke="#220308"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  fill="none"
                />
              </motion.svg>
            )}
          </motion.div>
        </div>

        {/* Status & Wide Progress Bar */}
        <div className="mt-12 flex flex-col items-center">
          <p className="font-serif-display text-[17.5px] tracking-[0.03em] text-[#F3E9E0]/95">
            {screens.envelope.openingLabel}
          </p>
          <div className="w-[188px] h-[2px] rounded-full bg-[#F3E9E0]/22 overflow-hidden mt-3.5">
            <motion.div
              initial={{ width: '0%' }}
              animate={{
                width:
                  stage === 'opening'
                    ? '100%'
                    : stage === 'cracking'
                      ? '12%'
                      : '0%',
              }}
              transition={{
                duration: stage === 'opening' ? autoAdvanceMs / 1000 : 0.25,
                ease: 'linear',
              }}
              className="h-full rounded-full bg-[#F3E9E0]"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
