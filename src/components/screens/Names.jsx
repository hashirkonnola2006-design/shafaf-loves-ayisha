import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';

/**
 * Screen 4: Couple Names ("ZAIN & HANNA") with large corner burgundy hydrangea & soft depth-of-field sprig.
 */
export function Names() {
  const prefersReducedMotion = useReducedMotion();
  const { couple, screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[148px] bg-cream-paper-fallback overflow-hidden select-none px-6">
      {/* Cream Cotton Paper Background */}
      <img
        src="/assets/cream-paper-texture.webp"
        srcSet="/assets/cream-paper-texture-800.webp 720w, /assets/cream-paper-texture.webp 1080w"
        sizes="(max-width: 430px) 100vw, 430px"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Eyebrow & Couple Names */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <p className="font-caps text-[12px] font-medium leading-[2.05] tracking-[0.22em] text-[#4E0E1A] uppercase whitespace-pre-line">
          {screens.names.eyebrow}
        </p>

        <div className="mt-11 flex flex-col items-center">
          <h2 className="font-serif-display text-[52px] font-medium tracking-[0.24em] pl-[0.24em] text-[#440914] leading-none">
            {couple.groomName}
          </h2>

          <span className="font-serif-display italic text-[38px] text-[#440914] my-3.5 leading-none">
            {couple.connector}
          </span>

          <h2 className="font-serif-display text-[52px] font-medium tracking-[0.24em] pl-[0.24em] text-[#440914] leading-none">
            {couple.brideName}
          </h2>
        </div>
      </motion.div>

      {/* Bottom-left soft out-of-focus warm-taupe botanical sprig */}
      <img
        src="/assets/gypsophila-corner.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute -bottom-5 -left-6 w-[168px] h-[168px] object-contain opacity-55 brightness-[0.65] sepia-[0.55] contrast-[1.08] blur-[1.2px] pointer-events-none"
      />

      {/* Bottom-right large Burgundy Hydrangea Cluster hugging corner with leaves up-left */}
      <img
        src="/assets/hydrangea-burgundy.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute -bottom-[104px] -right-[235px] w-[470px] h-[470px] object-contain rotate-[118deg] brightness-[0.94] contrast-[1.06] pointer-events-none drop-shadow-[0_10px_22px_rgba(32,6,12,0.2)]"
      />
    </section>
  );
}
