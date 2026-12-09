import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';

/**
 * Screen 12: Dark burgundy velvet closing screen (different drape fold than Cover).
 */
export function ThankYou() {
  const prefersReducedMotion = useReducedMotion();
  const { couple, screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center bg-burgundy-velvet-fallback overflow-hidden select-none px-8">
      {/* Velvet background (second drape angle) */}
      <img
        src="/assets/velvet-burgundy-2.webp"
        srcSet="/assets/velvet-burgundy-2-800.webp 720w, /assets/velvet-burgundy-2.webp 1080w"
        sizes="(max-width: 430px) 100vw, 430px"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#2A060D]/30 via-transparent to-[#22040A]/35 pointer-events-none"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center -mt-14"
      >
        <div className="font-serif-display text-[32px] font-light tracking-[0.14em] text-[#F3E9E0] flex items-center gap-2">
          <span>{couple.groomInitial}</span>
          <span className="font-extralight text-[29px] text-[#F3E9E0]/75 scale-y-110">
            |
          </span>
          <span>{couple.brideInitial}</span>
        </div>

        <h2 className="mt-5 font-serif-display italic text-[32px] font-normal text-[#F3E9E0] leading-none">
          {screens.thankYou.title}
        </h2>

        <p className="mt-3.5 font-serif-display italic text-[17px] leading-[1.45] text-[#E6D6C9]/90 whitespace-pre-line">
          {screens.thankYou.subtitle}
        </p>

        <OliveLeafIcon className="w-10 h-6 text-[#E6D6C9]/85 mt-6" />
      </motion.div>
    </section>
  );
}
