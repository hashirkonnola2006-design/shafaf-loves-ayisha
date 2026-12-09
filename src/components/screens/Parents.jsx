import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';

/**
 * Screen 5: Parents' blessings with warm pill badges, bold editorial typography, wide divider, and bottom-left gypsophila sprig.
 */
export function Parents() {
  const prefersReducedMotion = useReducedMotion();
  const { parents } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[114px] bg-cream-paper-fallback overflow-hidden select-none px-6">
      {/* Cream Cotton Paper Background */}
      <img
        src="/assets/cream-paper-texture.webp"
        srcSet="/assets/cream-paper-texture-800.webp 720w, /assets/cream-paper-texture.webp 1080w"
        sizes="(max-width: 430px) 100vw, 430px"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center w-full"
      >
        <p className="font-serif-display italic font-medium text-[25px] leading-[1.32] text-[#4E0E1A] whitespace-pre-line">
          {parents.heading}
        </p>

        {/* Groom's Parents */}
        <span className="mt-8 px-6 py-1 rounded-full bg-[#DFCBB9]/75 font-serif-display font-medium text-[15.5px] tracking-[0.02em] text-[#4E0E1A]">
          {parents.groomLabel}
        </span>
        <p className="mt-4 font-serif-display font-medium text-[23.5px] leading-[1.32] text-[#4E0E1A] whitespace-pre-line">
          {parents.groomNames}
        </p>

        <div className="w-36 h-[1px] bg-[#5A1220]/55 my-7" />

        {/* Bride's Parents */}
        <span className="px-6 py-1 rounded-full bg-[#DFCBB9]/75 font-serif-display font-medium text-[15.5px] tracking-[0.02em] text-[#4E0E1A]">
          {parents.brideLabel}
        </span>
        <p className="mt-4 font-serif-display font-medium text-[23.5px] leading-[1.32] text-[#4E0E1A] whitespace-pre-line">
          {parents.brideNames}
        </p>
      </motion.div>

      {/* Bottom-left warm Gypsophila sprig */}
      <img
        src="/assets/gypsophila-corner.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute -bottom-5 -left-8 w-[240px] h-[240px] object-contain opacity-95 sepia-[0.42] brightness-[0.94] contrast-[1.06] pointer-events-none"
      />
    </section>
  );
}
