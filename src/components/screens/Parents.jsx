import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { CreamPaperBackdrop } from '../common/CreamPaperBackdrop';

/**
 * Refined upright gold-green olive-sprig ornament (~44px tall) for the Blessings center divider.
 */
function VerticalOliveSprig({ className = 'h-[44px] w-auto text-[#8a7a3a]' }) {
  return (
    <svg
      viewBox="0 0 36 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate curved stem */}
      <path
        d="M17 48 C16.5 36, 17 22, 19.5 6"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Olive leaves */}
      <path d="M16.8 39 C11.5 37.5, 9 33, 12.2 31.2 C14.8 32.5, 16.5 35.5, 16.8 39 Z" fill="currentColor" fillOpacity="0.88" />
      <path d="M17.2 34 C22.5 33.5, 25.5 29.2, 22.8 27.2 C20 28.2, 18 30.8, 17.2 34 Z" fill="currentColor" fillOpacity="0.82" />
      <path d="M17.4 25 C12 23.2, 10 18.8, 13.5 17.4 C15.8 19, 17.2 21.8, 17.4 25 Z" fill="currentColor" fillOpacity="0.9" />
      <path d="M18.2 20 C23.8 19, 26.8 14.8, 24 12.8 C21.2 14.2, 19.2 16.8, 18.2 20 Z" fill="currentColor" fillOpacity="0.82" />
      <path d="M19 12 C15.2 9.5, 14.8 5.4, 17.8 4.4 C19.5 6.5, 19.8 9.2, 19 12 Z" fill="currentColor" fillOpacity="0.88" />
      {/* Small olive berry accents */}
      <circle cx="15" cy="30" r="1.4" fill="currentColor" fillOpacity="0.95" />
      <circle cx="21" cy="23.5" r="1.4" fill="currentColor" fillOpacity="0.95" />
    </svg>
  );
}

function DesktopParentColumn({ label, rawNames, delay, prefersReducedMotion }) {
  const lines = rawNames.split('\n').map((l) => l.trim()).filter(Boolean);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center w-[30vw]"
    >
      <span className="font-caps font-semibold text-[clamp(13px,1.1vw,18px)] tracking-[0.32em] text-[#8a6a3b] uppercase mb-[28px]">
        {label}
      </span>

      <div className="font-serif-display font-medium text-[clamp(30px,2.9vw,52px)] leading-[1.3] text-[#5a0f1e] flex flex-col items-center">
        {lines.map((line, i) => {
          const isAmp = line === '&';
          return (
            <span
              key={i}
              className={isAmp ? 'text-[0.86em] font-normal opacity-85 my-0.5' : ''}
            >
              {line}
            </span>
          );
        })}
      </div>
    </motion.div>
  );
}

/**
 * Screen 5: Parents' blessings.
 * Mobile & Tablet (<1024px): preserved vertical/compact folio layout.
 * Desktop (1024px+): full-bleed luxury stationery editorial spread matching reference proportions.
 */
export function Parents() {
  const prefersReducedMotion = useReducedMotion();
  const { parents } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[114px] md:justify-center md:pt-0 bg-cream-paper-fallback overflow-hidden select-none px-6 md:px-12 lg:px-0">
      {/* Paper Background (<1024px warm portrait cotton | 1024px+ fine even ivory grain) */}
      <CreamPaperBackdrop />

      {/* ======================================================================= */}
      {/* MOBILE & TABLET (<1024px) LAYOUT — Unchanged                           */}
      {/* ======================================================================= */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="lg:hidden relative z-10 flex flex-col items-center text-center w-full max-w-[760px] md:-mt-6"
      >
        <p className="font-serif-display italic font-medium text-[25px] md:text-[32px] leading-[1.32] text-[#4E0E1A] whitespace-pre-line md:whitespace-normal">
          {parents.heading}
        </p>

        <div className="w-full mt-8 md:mt-12 flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] items-center md:gap-10">
          <div className="flex flex-col items-center">
            <span className="px-6 py-1 rounded-full bg-[#DFCBB9]/75 font-serif-display font-medium text-[15.5px] md:text-[16.5px] tracking-[0.02em] text-[#4E0E1A]">
              {parents.groomLabel}
            </span>
            <p className="mt-4 md:mt-5 font-serif-display font-medium text-[23.5px] md:text-[26px] leading-[1.35] text-[#4E0E1A] whitespace-pre-line">
              {parents.groomNames}
            </p>
          </div>

          <div className="w-36 h-[1px] md:w-[1px] md:h-36 bg-[#5A1220]/45 my-7 md:my-0" />

          <div className="flex flex-col items-center">
            <span className="px-6 py-1 rounded-full bg-[#DFCBB9]/75 font-serif-display font-medium text-[15.5px] md:text-[16.5px] tracking-[0.02em] text-[#4E0E1A]">
              {parents.brideLabel}
            </span>
            <p className="mt-4 md:mt-5 font-serif-display font-medium text-[23.5px] md:text-[26px] leading-[1.35] text-[#4E0E1A] whitespace-pre-line">
              {parents.brideNames}
            </p>
          </div>
        </div>
      </motion.div>

      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="lg:hidden absolute -bottom-5 -left-8 w-[240px] h-[240px] md:w-[290px] md:h-[290px] object-contain opacity-95 sepia-[0.42] brightness-[0.94] contrast-[1.06] pointer-events-none"
      />

      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="hidden md:block lg:hidden absolute -bottom-6 -right-8 w-[230px] h-[230px] object-contain scale-x-[-1] opacity-55 sepia-[0.42] brightness-[0.94] pointer-events-none"
      />

      {/* ======================================================================= */}
      {/* DESKTOP (1024px+) EDITORIAL REDESIGN — Matches Reference Composition   */}
      {/* ======================================================================= */}

      {/* Editorial Italic Headline centered at ~24vh */}
      <motion.h2
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block absolute top-[21.5dvh] left-1/2 -translate-x-1/2 z-10 w-full max-w-[85vw] text-center font-serif-display italic font-medium text-[clamp(48px,4.6vw,80px)] leading-[1.1] tracking-[-0.01em] text-[#5a0f1e]"
      >
        {parents.heading}
      </motion.h2>

      {/* Two-Column Parents Block & Gradient Gold Center Divider with Olive Sprig */}
      <div className="hidden lg:flex absolute top-[54dvh] -translate-y-1/2 left-1/2 -translate-x-1/2 z-10 items-center justify-center gap-[3.5vw]">
        <DesktopParentColumn
          label={parents.groomLabel}
          rawNames={parents.groomNames}
          delay={0.18}
          prefersReducedMotion={prefersReducedMotion}
        />

        {/* Center 1px Gold Gradient Divider drawing from center outward + Olive Sprig */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center justify-center h-[32dvh] max-h-[320px] min-h-[220px] w-[40px] shrink-0"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-[1px] flex-1 origin-bottom"
            style={{
              background:
                'linear-gradient(to bottom, rgba(184,151,90,0) 0%, rgba(184,151,90,0.7) 100%)',
            }}
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="my-[14px] shrink-0"
          >
            <VerticalOliveSprig className="h-[44px] w-auto text-[#8a7a3a]" />
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-[1px] flex-1 origin-top"
            style={{
              background:
                'linear-gradient(to bottom, rgba(184,151,90,0.7) 0%, rgba(184,151,90,0) 100%)',
            }}
          />
        </div>

        <DesktopParentColumn
          label={parents.brideLabel}
          rawNames={parents.brideNames}
          delay={0.33}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>

      {/* Desktop Bottom-Left Lush Creamy Baby's-Breath + Dual Burgundy Hydrangea Florets */}
      <div
        aria-hidden="true"
        className={`hidden lg:block absolute left-[-1%] bottom-[-1.5%] w-[clamp(240px,22vw,420px)] h-[49dvh] pointer-events-none z-[6] ${
          prefersReducedMotion ? '' : 'botanical-sway'
        }`}
      >
        <img
          src="/assets/parents-gypsophila-hydrangea.webp"
          decoding="async"
          alt=""
          className="w-full h-full object-contain object-left-bottom sepia-[0.06] brightness-[0.985]"
        />
      </div>

      {/* Desktop Bottom-Right Pure Relief Blind-Embossed Cotton Botanical Sprig */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute right-[-0.8%] bottom-[-2%] w-[clamp(220px,18vw,340px)] h-auto opacity-95 pointer-events-none z-[5]"
      >
        <img
          src="/assets/parents-embossed-sprig.webp"
          decoding="async"
          alt=""
          className="w-full h-auto block"
        />
      </div>
    </section>
  );
}
