import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';
import { VelvetBackdrop } from '../common/VelvetBackdrop';

/**
 * Screen 12: Dark burgundy velvet closing screen (different drape fold than Cover).
 */
export function ThankYou() {
  const prefersReducedMotion = useReducedMotion();
  const { couple, screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center bg-transparent overflow-hidden select-none px-8">
      {/* Top-feathered Velvet Backdrop container dissolving cleanly out of the Cream Paper underneath */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-burgundy-velvet-fallback pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.14) 8%, rgba(0, 0, 0, 0.52) 17%, rgba(0, 0, 0, 0.88) 26%, black 34%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.14) 8%, rgba(0, 0, 0, 0.52) 17%, rgba(0, 0, 0, 0.88) 26%, black 34%, black 100%)',
        }}
      >
        <VelvetBackdrop variant={2} showGlow />
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center -mt-14 md:mt-0"
      >
        <div
          className="font-serif-display text-[32px] md:text-[44px] lg:text-[clamp(48px,4.2vw,68px)] font-light tracking-[0.14em] text-[#F3E3D8] flex items-center gap-2 md:gap-3 lg:gap-4"
          style={{ textShadow: '0 2px 24px rgba(255, 210, 185, 0.2)' }}
        >
          <span>{couple.groomInitial}</span>
          <span className="font-extralight text-[29px] md:text-[40px] lg:text-[clamp(42px,3.6vw,58px)] text-[#F3E3D8]/75 scale-y-110">
            |
          </span>
          <span>{couple.brideInitial}</span>
        </div>

        <h2 className="mt-5 md:mt-6 font-serif-display italic text-[32px] md:text-[42px] lg:text-[clamp(42px,3.4vw,56px)] font-normal text-[#F3E3D8] leading-none">
          {screens.thankYou.title}
        </h2>

        <p className="mt-3.5 md:mt-5 font-serif-display italic text-[17px] md:text-[21px] lg:text-[clamp(20px,1.4vw,24px)] leading-[1.45] text-[#E6D6C9]/90 whitespace-pre-line">
          {screens.thankYou.subtitle}
        </p>

        <OliveLeafIcon className="w-10 md:w-12 lg:w-14 h-6 md:h-7 text-[#E6D6C9]/85 mt-6 md:mt-7" />
      </motion.div>
    </section>
  );
}
