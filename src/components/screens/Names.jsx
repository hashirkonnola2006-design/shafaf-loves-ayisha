import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { CreamPaperBackdrop } from '../common/CreamPaperBackdrop';

/**
 * Tactile letterpress-embossed Mughal/Islamic cusped ogee arch:
 * - Mobile & Tablet (<1024px): tall portrait arch matching the phone/folio stationery proportions.
 * - Desktop (1024px+): wide grand Mughal cusped arch (aspect ~0.72, pronounced shoulder cusps,
 *   starts cleanly below the floating pill nav at ~13% height and fades gently above pagination).
 */
function MughalCuspedArch({ prefersReducedMotion }) {
  const mobileArchPath =
    'M 29 660 L 29 224 C 29 178, 44 150, 74 134 C 72 110, 96 86, 134 66 C 165 50, 185 33, 195 14 C 205 33, 225 50, 256 66 C 294 86, 318 110, 316 134 C 346 150, 361 178, 361 224 L 361 660';

  // Wide 540x750 (aspect 0.72) Mughal cusped arch with pronounced shoulder notches (~28% arch height)
  const desktopArchPath =
    'M 26 740 L 26 242 C 26 190, 56 154, 108 134 C 102 108, 130 88, 174 68 C 218 48, 250 32, 270 12 C 290 32, 322 48, 366 68 C 410 88, 438 108, 432 134 C 484 154, 514 190, 514 242 L 514 740';

  return (
    <>
      {/* Mobile & Tablet (<1024px) Portrait Arch — unchanged */}
      <motion.svg
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        viewBox="0 0 390 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="lg:hidden absolute inset-x-0 mx-auto top-[52px] md:top-[30px] w-full max-w-[440px] md:max-w-[580px] h-[80%] md:h-[89%] z-[4] pointer-events-none"
      >
        <defs>
          <linearGradient id="mughalArchFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="62%" stopColor="white" stopOpacity="0.92" />
            <stop offset="86%" stopColor="white" stopOpacity="0.32" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="mughalArchMask">
            <rect x="0" y="0" width="390" height="680" fill="url(#mughalArchFade)" />
          </mask>
          <filter id="embossRelief" x="-8%" y="-8%" width="116%" height="116%">
            <feDropShadow dx="-1" dy="-1" stdDeviation="0.9" floodColor="#FFFFFF" floodOpacity="0.72" />
            <feDropShadow dx="1.4" dy="1.8" stdDeviation="1.4" floodColor="#785046" floodOpacity="0.16" />
          </filter>
        </defs>

        <g mask="url(#mughalArchMask)" filter="url(#embossRelief)">
          <path
            d={mobileArchPath}
            transform="translate(-1.1, -1.1)"
            stroke="rgba(255,255,255,0.74)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={mobileArchPath}
            stroke="rgba(162,132,116,0.34)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={mobileArchPath}
            transform="translate(0.7, 0.7)"
            stroke="#F3E9E0"
            strokeOpacity="0.88"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </motion.svg>

      {/* Desktop (1024px+) Wide 0.72-Aspect Mughal Cusped Arch with Smooth Bottom Mask */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[clamp(108px,13.8vh,148px)] w-[clamp(520px,48vw,900px)] h-[73dvh] overflow-hidden z-[4] pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)',
        }}
      >
        <motion.svg
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          viewBox="0 0 540 750"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
        >
          <defs>
            <filter id="embossReliefDesktop" x="-8%" y="-8%" width="116%" height="116%">
              <feDropShadow dx="-1.1" dy="-1.1" stdDeviation="0.95" floodColor="#FFFFFF" floodOpacity="0.75" />
              <feDropShadow dx="1.5" dy="2" stdDeviation="1.5" floodColor="#785046" floodOpacity="0.18" />
            </filter>
          </defs>

          <g filter="url(#embossReliefDesktop)">
            <path
              d={desktopArchPath}
              transform="translate(-1.2, -1.2)"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={desktopArchPath}
              stroke="rgba(162,132,116,0.34)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={desktopArchPath}
              transform="translate(0.75, 0.75)"
              stroke="#F3E9E0"
              strokeOpacity="0.9"
              strokeWidth="1.45"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </motion.svg>
      </div>
    </>
  );
}

/**
 * Screen 4: Couple Names ("SHAFAF & AYISHA") hero card with Mughal cusped embossed arch,
 * luxury stationery paper texture, staggered entrance, and interactive floral parallax.
 */
export function Names() {
  const prefersReducedMotion = useReducedMotion();
  const { couple, screens } = INVITATION_CONFIG;
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const handleOrientation = (e) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (e.beta - 35) / 30));
      setParallax({ x: nx * 5, y: ny * 5 });
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx * 4, y: ny * 4 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none px-6"
      style={{
        background: 'linear-gradient(165deg, #f3e9e0 0%, #efe2d6 100%)',
      }}
    >
      {/* Responsive Cream Cotton Paper Texture */}
      <CreamPaperBackdrop />

      {/* SVG Paper-Grain Noise Overlay (~5% opacity) */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.05] mix-blend-multiply pointer-events-none"
      >
        <filter id="paperGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#paperGrain)" />
      </svg>

      {/* Soft Ambient Bottom Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0.16) 0%, transparent 62%, rgba(120,80,70,0.09) 100%)',
        }}
      />

      {/* Embossed Mughal Cusped Arch */}
      <MughalCuspedArch prefersReducedMotion={prefersReducedMotion} />

      {/* Centered Staggered Invitation Typography inside Arch */}
      <div className="relative z-10 flex flex-col items-center text-center -mt-14 md:-mt-6 lg:mt-6 w-full lg:max-w-[720px]">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-caps text-[12px] sm:text-[13px] md:text-[12.5px] lg:text-[14.5px] font-normal leading-[1.9] tracking-[0.24em] lg:tracking-[0.28em] text-[#5a0f1e] uppercase whitespace-pre-line max-w-[290px] md:max-w-[280px] lg:max-w-[400px]"
        >
          {screens.names.eyebrow}
        </motion.p>

        <div className="mt-9 md:mt-7 lg:mt-8 flex flex-col items-center">
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-[clamp(44px,12.8vw,56px)] md:text-[54px] lg:text-[clamp(56px,5.4vw,96px)] font-medium tracking-[0.2em] pl-[0.2em] text-[#5a0f1e] leading-none"
          >
            {couple.groomName}
          </motion.h2>

          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display italic text-[46px] md:text-[46px] lg:text-[clamp(46px,4.2vw,68px)] text-[#5a0f1e] my-5 md:my-3.5 lg:my-4 leading-none"
          >
            {couple.connector}
          </motion.span>

          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-[clamp(44px,12.8vw,56px)] md:text-[54px] lg:text-[clamp(56px,5.4vw,96px)] font-medium tracking-[0.2em] pl-[0.2em] text-[#5a0f1e] leading-none"
          >
            {couple.brideName}
          </motion.h2>
        </div>
      </div>

      {/* Bottom-left soft diagonal window leaf shadow (~8% opacity) */}
      <motion.svg
        animate={{ x: parallax.x * 0.4, y: parallax.y * 0.4 }}
        transition={{ type: 'spring', stiffness: 90, damping: 24 }}
        viewBox="0 0 220 220"
        aria-hidden="true"
        className="absolute -bottom-6 -left-6 w-[205px] lg:w-[290px] h-[205px] lg:h-[290px] opacity-[0.08] blur-[5px] pointer-events-none z-[5]"
      >
        <path
          d="M-15 220 C35 170, 75 115, 138 64 C105 114, 70 168, 22 225 Z"
          fill="#4A251B"
        />
        <path
          d="M-10 185 C25 130, 58 88, 108 38 C82 90, 48 138, 8 192 Z"
          fill="#4A251B"
        />
        <path
          d="M30 225 C80 180, 125 145, 178 112 C138 152, 95 188, 55 230 Z"
          fill="#4A251B"
        />
      </motion.svg>

      {/* Two larger loose burgundy hydrangea petals lower-left (~44-48px) with soft contact shadows */}
      <motion.img
        src="/assets/hydrangea-floret-1.webp"
        decoding="async"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: parallax.x * 0.7,
          y: parallax.y * 0.7,
        }}
        transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        alt=""
        aria-hidden="true"
        className="absolute bottom-[16.5%] left-[13%] lg:left-[8%] w-[46px] lg:w-[56px] h-[46px] lg:h-[56px] object-contain rotate-[-14deg] pointer-events-none z-[6] drop-shadow-[2px_6px_6px_rgba(60,20,25,0.32)]"
      />
      <motion.img
        src="/assets/hydrangea-floret-2.webp"
        decoding="async"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: parallax.x * 0.9,
          y: parallax.y * 0.9,
        }}
        transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        alt=""
        aria-hidden="true"
        className="absolute bottom-[9.5%] left-[23.5%] lg:left-[15%] w-[42px] lg:w-[50px] h-[42px] lg:h-[50px] object-contain rotate-[18deg] pointer-events-none z-[6] drop-shadow-[2px_6px_6px_rgba(60,20,25,0.32)]"
      />

      {/* Mobile & Tablet (<1024px) Bottom-right Florals Layer — unchanged */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 16, y: 16 }}
        animate={{ opacity: 1, x: parallax.x, y: parallax.y }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none z-[6]"
      >
        <img
          src="/assets/gypsophila-corner-800.webp"
          decoding="async"
          alt=""
          className="absolute bottom-[118px] md:bottom-[104px] -right-[14px] md:-right-[18px] w-[128px] h-[128px] md:w-[132px] md:h-[132px] object-contain rotate-[-24deg] opacity-95 sepia-[0.18] brightness-[1.02] pointer-events-none z-[7]"
        />

        <img
          src="/assets/hydrangea-burgundy-800.webp"
          decoding="async"
          alt=""
          className="absolute -bottom-[98px] -right-[224px] md:-bottom-[136px] md:-right-[234px] w-[460px] h-[460px] md:w-[460px] md:h-[460px] object-contain rotate-[118deg] pointer-events-none z-[6] drop-shadow-[0_12px_24px_rgba(50,15,20,0.22)]"
        />
      </motion.div>

      {/* Desktop (1024px+) Bottom-Right Hydrangea Corner Cluster anchored at right: -2%, bottom: -3% */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 16, y: 16 }}
        animate={{ opacity: 1, x: parallax.x, y: parallax.y }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="hidden lg:block absolute right-[-2%] bottom-[-3%] w-[clamp(300px,25vw,520px)] h-auto pointer-events-none z-[6]"
      >
        <img
          src="/assets/gypsophila-corner-800.webp"
          decoding="async"
          alt=""
          className="absolute right-[4%] top-[6%] w-[44%] h-auto object-contain rotate-[-24deg] opacity-95 sepia-[0.18] brightness-[1.02] pointer-events-none z-[7]"
        />
        <img
          src="/assets/hydrangea-corner-desktop.webp"
          decoding="async"
          alt=""
          className="relative w-full h-auto block pointer-events-none z-[6]"
          style={{
            filter: 'drop-shadow(-8px 10px 18px rgba(60, 20, 20, 0.25))',
          }}
        />
      </motion.div>
    </section>
  );
}
