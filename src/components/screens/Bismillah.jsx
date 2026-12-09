import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';

/**
 * Screen 3: Bismillah calligraphy, English translation, divider, and bottom gypsophila branches.
 */
export function Bismillah() {
  const prefersReducedMotion = useReducedMotion();
  const { screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[205px] md:justify-center md:pt-0 bg-cream-paper-fallback overflow-hidden select-none px-8">
      {/* Cream Cotton Paper Background */}
      <img
        src="/assets/cream-paper-texture-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Centered Calligraphy & Translation */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center md:-mt-8 max-w-[540px]"
      >
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-[31px] md:text-[42px] leading-[1.8] text-[#5A1220] tracking-normal"
        >
          {screens.bismillah.arabic}
        </p>

        <p className="font-serif-display italic text-[18.5px] md:text-[23px] leading-[1.45] text-[#5A1220]/90 whitespace-pre-line mt-5 md:mt-7">
          {screens.bismillah.translation}
        </p>

        <div className="w-7 md:w-16 h-[1px] bg-[#6B1626]/45 mt-6 md:mt-8" />
      </motion.div>

      {/* Bottom-left Gypsophila branch */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-5 -left-6 w-[200px] h-[200px] md:w-[280px] md:h-[280px] object-contain opacity-90 sepia-[.18] brightness-[.97] pointer-events-none"
      />

      {/* Bottom-right Gypsophila branch */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-7 -right-6 w-[138px] h-[138px] md:w-[220px] md:h-[220px] object-contain scale-x-[-1] rotate-[-10deg] opacity-80 sepia-[.18] brightness-[.97] pointer-events-none"
      />
    </section>
  );
}
