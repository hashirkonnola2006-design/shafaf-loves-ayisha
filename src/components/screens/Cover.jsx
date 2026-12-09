import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';

/**
 * Screen 1: Dark burgundy velvet cover with top-left gypsophila, monogram, and "Tap to Open".
 */
export function Cover({ onNext }) {
  const prefersReducedMotion = useReducedMotion();
  const { couple, screens } = INVITATION_CONFIG;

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
      aria-label="Wedding invitation cover. Tap to open."
      className="relative w-full h-full flex flex-col items-center justify-center bg-burgundy-velvet-fallback overflow-hidden cursor-pointer select-none"
    >
      {/* High-resolution velvet fabric + integrated top-left baby's-breath background */}
      <img
        src="/assets/cover-velvet-florals-800.webp"
        decoding="async"
        fetchPriority="high"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Subtle vignette for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#2A060D]/28 via-[#3F0B16]/20 to-[#22040A]/52 pointer-events-none"
      />

      {/* Subtle desktop/tablet inset editorial hairline frame */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-6 rounded-[24px] border border-[#C9A97E]/15 pointer-events-none z-[5]"
      />

      {/* Center Monogram & Subtitle */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center px-6 -mt-8 md:mt-0"
      >
        <h1 className="font-serif-display text-[44px] md:text-[64px] font-light leading-none tracking-[0.12em] text-[#F3E9E0] flex items-center gap-2.5 md:gap-4">
          <span>{couple.groomInitial}</span>
          <span className="font-extralight text-[40px] md:text-[56px] text-[#F3E9E0]/75 scale-y-110">
            |
          </span>
          <span>{couple.brideInitial}</span>
        </h1>

        <p className="font-caps text-[10px] md:text-[12px] tracking-[0.28em] md:tracking-[0.34em] text-[#E6D6C9]/90 uppercase mt-3.5 md:mt-5 pl-[0.28em]">
          {screens.cover.subtitle}
        </p>

        <div className="w-7 md:w-12 h-[1px] bg-[#E6D6C9]/55 mt-4 md:mt-5" />
      </motion.div>

      {/* Bottom Tap to Open prompt */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : {
                y: [0, -5, 0],
              }
        }
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-11 left-0 right-0 z-10 flex flex-col items-center safe-bottom pointer-events-none"
      >
        <ChevronUp className="w-4 h-4 stroke-[1.3] text-[#E6D6C9]/85" />
        <span className="font-serif-display italic text-[13.5px] tracking-[0.04em] text-[#F3E9E0]/90 mt-0.5">
          {screens.cover.tapPrompt}
        </span>
      </motion.div>
    </section>
  );
}
