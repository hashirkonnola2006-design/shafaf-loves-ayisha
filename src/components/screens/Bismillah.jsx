import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { CreamPaperBackdrop } from '../common/CreamPaperBackdrop';

/**
 * Screen 3: Bismillah calligraphy, English translation, divider, and bottom gypsophila branches.
 */
export function Bismillah() {
  const prefersReducedMotion = useReducedMotion();
  const { screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[205px] md:justify-center md:pt-0 bg-cream-paper-fallback overflow-hidden select-none px-8">
      {/* Responsive Cream Cotton Paper Background */}
      <CreamPaperBackdrop />

      {/* Centered Calligraphy & Translation */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center md:-mt-8 max-w-[540px] lg:max-w-[720px]"
      >
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-[31px] md:text-[42px] lg:text-[clamp(44px,3.2vw,56px)] leading-[1.8] text-[#5A1220] tracking-normal"
        >
          {screens.bismillah.arabic}
        </p>

        <p className="font-serif-display italic text-[18.5px] md:text-[23px] lg:text-[clamp(22px,1.7vw,27px)] leading-[1.45] text-[#5A1220]/90 whitespace-pre-line mt-5 md:mt-7 lg:mt-8">
          {screens.bismillah.translation}
        </p>

        <div className="w-7 md:w-16 lg:w-20 h-[1px] bg-[#6B1626]/45 mt-6 md:mt-8" />
      </motion.div>

      {/* Bottom-left Gypsophila branch (true corner on desktop, scaled ~1.3x) */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-5 -left-6 w-[200px] h-[200px] md:w-[280px] md:h-[280px] lg:w-[clamp(300px,24vw,390px)] lg:h-auto object-contain opacity-90 sepia-[.18] brightness-[.97] pointer-events-none"
      />

      {/* Bottom-right Gypsophila branch (true corner on desktop, scaled ~1.3x) */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-7 -right-6 w-[138px] h-[138px] md:w-[220px] md:h-[220px] lg:w-[clamp(240px,19vw,320px)] lg:h-auto object-contain scale-x-[-1] rotate-[-10deg] opacity-80 sepia-[.18] brightness-[.97] pointer-events-none"
      />
    </section>
  );
}
