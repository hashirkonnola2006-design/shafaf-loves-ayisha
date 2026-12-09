import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { CreamPaperBackdrop } from '../common/CreamPaperBackdrop';

/**
 * Screen 5: Parents' blessings.
 * Mobile: vertical stack. Tablet & Desktop (md+): balanced side-by-side two-column spread with vertical divider.
 */
export function Parents() {
  const prefersReducedMotion = useReducedMotion();
  const { parents } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[114px] md:justify-center md:pt-0 bg-cream-paper-fallback overflow-hidden select-none px-6 md:px-12">
      {/* Responsive Cream Cotton Paper Background */}
      <CreamPaperBackdrop />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center w-full max-w-[760px] lg:max-w-[820px] md:-mt-6 lg:mt-0"
      >
        <p className="font-serif-display italic font-medium text-[25px] md:text-[32px] lg:text-[clamp(30px,2.4vw,38px)] leading-[1.32] text-[#4E0E1A] whitespace-pre-line md:whitespace-normal">
          {parents.heading}
        </p>

        {/* Responsive: Vertical stack on mobile -> Side-by-side 2 columns on tablet/desktop */}
        <div className="w-full mt-8 md:mt-12 lg:mt-14 flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] items-center md:gap-10 lg:gap-14">
          {/* Groom's Parents */}
          <div className="flex flex-col items-center">
            <span className="px-6 py-1 rounded-full bg-[#DFCBB9]/75 font-serif-display font-medium text-[15.5px] md:text-[16.5px] lg:text-[18px] tracking-[0.02em] text-[#4E0E1A]">
              {parents.groomLabel}
            </span>
            <p className="mt-4 md:mt-5 font-serif-display font-medium text-[23.5px] md:text-[26px] lg:text-[clamp(26px,2vw,32px)] leading-[1.35] text-[#4E0E1A] whitespace-pre-line">
              {parents.groomNames}
            </p>
          </div>

          {/* Horizontal divider on mobile, tall vertical divider on tablet/desktop */}
          <div className="w-36 h-[1px] md:w-[1px] md:h-36 lg:h-44 bg-[#5A1220]/45 my-7 md:my-0" />

          {/* Bride's Parents */}
          <div className="flex flex-col items-center">
            <span className="px-6 py-1 rounded-full bg-[#DFCBB9]/75 font-serif-display font-medium text-[15.5px] md:text-[16.5px] lg:text-[18px] tracking-[0.02em] text-[#4E0E1A]">
              {parents.brideLabel}
            </span>
            <p className="mt-4 md:mt-5 font-serif-display font-medium text-[23.5px] md:text-[26px] lg:text-[clamp(26px,2vw,32px)] leading-[1.35] text-[#4E0E1A] whitespace-pre-line">
              {parents.brideNames}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bottom-left warm Gypsophila sprig (~1.3x at true viewport corner on desktop) */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-5 -left-8 w-[240px] h-[240px] md:w-[290px] md:h-[290px] lg:w-[clamp(300px,24vw,390px)] lg:h-auto object-contain opacity-95 sepia-[0.42] brightness-[0.94] contrast-[1.06] pointer-events-none"
      />

      {/* Tablet/Desktop symmetrical faint right sprig */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute -bottom-6 -right-8 w-[230px] h-[230px] lg:w-[clamp(260px,20vw,340px)] lg:h-auto object-contain scale-x-[-1] opacity-55 lg:opacity-70 sepia-[0.42] brightness-[0.94] pointer-events-none"
      />
    </section>
  );
}
