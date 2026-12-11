import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';

/**
 * Screen 11: Dua in Arabic calligraphy, italic English translation, divider, and olive-leaf icon.
 */
export function Dua() {
  const prefersReducedMotion = useReducedMotion();
  const { screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[132px] md:justify-center md:pt-0 bg-transparent overflow-x-clip overflow-y-visible select-none px-7 md:px-14">

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center md:max-w-[660px] lg:max-w-[720px]"
      >
        <h2 className="font-serif-display italic text-[24px] md:text-[32px] lg:text-[clamp(30px,2.4vw,38px)] font-normal text-[#5A1220]">
          {screens.dua.title}
        </h2>

        <p
          dir="rtl"
          lang="ar"
          className="mt-10 md:mt-11 font-arabic text-[27px] md:text-[34px] lg:text-[clamp(36px,2.9vw,46px)] leading-[1.95] text-[#5A1220] tracking-normal"
        >
          {screens.dua.arabic}
        </p>

        <p className="mt-7 md:mt-8 font-serif-display italic text-[17.5px] md:text-[22px] lg:text-[clamp(20px,1.6vw,25px)] leading-[1.45] text-[#5A1220]/90 whitespace-pre-line">
          {screens.dua.translation}
        </p>

        <div className="w-7 md:w-12 lg:w-16 h-[1px] bg-[#6B1626]/45 mt-6 md:mt-8" />

        <OliveLeafIcon className="w-10 md:w-12 h-6 md:h-7 text-[#5A1220]/80 mt-6 md:mt-7" />
      </motion.div>

      {/* Desktop Corner Gypsophila Accent softly grounded before ThankYou transition */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 -left-6 w-[clamp(260px,20vw,340px)] h-auto object-contain opacity-75 sepia-[0.22] pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
        }}
      />
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 -right-6 w-[clamp(230px,18vw,300px)] h-auto object-contain scale-x-[-1] opacity-65 sepia-[0.22] pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
        }}
      />
    </section>
  );
}
