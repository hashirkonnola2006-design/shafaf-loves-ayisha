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
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[132px] bg-cream-paper-fallback overflow-hidden select-none px-7">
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
        className="relative z-10 flex flex-col items-center text-center"
      >
        <h2 className="font-serif-display italic text-[24px] font-normal text-[#5A1220]">
          {screens.dua.title}
        </h2>

        <p
          dir="rtl"
          lang="ar"
          className="mt-10 font-arabic text-[27px] leading-[1.95] text-[#5A1220] tracking-normal"
        >
          {screens.dua.arabic}
        </p>

        <p className="mt-7 font-serif-display italic text-[17.5px] leading-[1.45] text-[#5A1220]/90 whitespace-pre-line">
          {screens.dua.translation}
        </p>

        <div className="w-7 h-[1px] bg-[#6B1626]/45 mt-6" />

        <OliveLeafIcon className="w-10 h-6 text-[#5A1220]/80 mt-6" />
      </motion.div>
    </section>
  );
}
