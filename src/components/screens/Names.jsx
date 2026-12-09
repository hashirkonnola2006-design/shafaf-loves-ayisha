import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { CreamPaperBackdrop } from '../common/CreamPaperBackdrop';

/**
 * Tactile letterpress-embossed Mughal/Islamic cusped ogee arch (~85% width, ~80% height)
 * with shoulder cusps and soft top-left highlight / recessed inner-outer shadow.
 */
function MughalCuspedArch({ prefersReducedMotion }) {
  // Ogee point at top (195, 16), sweeping shoulders with crisp Mughal cusp notches at y~128,
  // vertical flanks at x=29 and x=361 (85.1% of 390 viewBox), fading cleanly near bottom.
  const archPath =
    'M 29 660 L 29 224 C 29 178, 44 150, 74 134 C 72 110, 96 86, 134 66 C 165 50, 185 33, 195 14 C 205 33, 225 50, 256 66 C 294 86, 318 110, 316 134 C 346 150, 361 178, 361 224 L 361 660';

  return (
    <motion.svg
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      viewBox="0 0 390 680"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="absolute inset-x-0 mx-auto top-[52px] md:top-[30px] lg:top-[13vh] w-full max-w-[440px] md:max-w-[580px] lg:max-w-[680px] h-[80%] md:h-[89%] lg:h-[78vh] lg:max-h-[680px] z-[4] pointer-events-none"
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
        {/* Top-left bright paper rim highlight */}
        <path
          d={archPath}
          transform="translate(-1.1, -1.1)"
          stroke="rgba(255,255,255,0.74)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Recessed cream-taupe embossed groove */}
        <path
          d={archPath}
          stroke="rgba(162,132,116,0.34)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner cream paper crest ridge */}
        <path
          d={archPath}
          transform="translate(0.7, 0.7)"
          stroke="#F3E9E0"
          strokeOpacity="0.88"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </motion.svg>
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
      <div className="relative z-10 flex flex-col items-center text-center -mt-14 md:-mt-6 lg:mt-4 w-full lg:max-w-[720px]">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-caps text-[12px] sm:text-[13px] md:text-[12.5px] lg:text-[14px] font-normal leading-[1.9] tracking-[0.24em] lg:tracking-[0.28em] text-[#5a0f1e] uppercase whitespace-pre-line max-w-[290px] md:max-w-[280px] lg:max-w-[360px]"
        >
          {screens.names.eyebrow}
        </motion.p>

        <div className="mt-9 md:mt-7 lg:mt-8 flex flex-col items-center">
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-[clamp(44px,12.8vw,56px)] md:text-[54px] lg:text-[clamp(54px,4.5vw,74px)] font-medium tracking-[0.2em] pl-[0.2em] text-[#5a0f1e] leading-none"
          >
            {couple.groomName}
          </motion.h2>

          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display italic text-[46px] md:text-[46px] lg:text-[clamp(44px,3.6vw,58px)] text-[#5a0f1e] my-5 md:my-3.5 lg:my-4 leading-none"
          >
            {couple.connector}
          </motion.span>

          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-[clamp(44px,12.8vw,56px)] md:text-[54px] lg:text-[clamp(54px,4.5vw,74px)] font-medium tracking-[0.2em] pl-[0.2em] text-[#5a0f1e] leading-none"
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

      {/* Bottom-right Florals Layer with gentle drift-in & subtle parallax */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 16, y: 16 }}
        animate={{ opacity: 1, x: parallax.x, y: parallax.y }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[6]"
      >
        {/* Crisp white baby's-breath sprig over top-right hydrangea crown */}
        <img
          src="/assets/gypsophila-corner-800.webp"
          decoding="async"
          alt=""
          className="absolute bottom-[118px] md:bottom-[104px] lg:bottom-[180px] -right-[14px] md:-right-[18px] lg:right-[68px] w-[128px] h-[128px] md:w-[132px] md:h-[132px] lg:w-[200px] lg:h-[200px] object-contain rotate-[-24deg] opacity-95 sepia-[0.18] brightness-[1.02] pointer-events-none z-[7]"
        />

        {/* Lush Burgundy Hydrangea Cluster with olive-green leaves bleeding off right & bottom */}
        <img
          src="/assets/hydrangea-burgundy-800.webp"
          decoding="async"
          alt=""
          className="absolute -bottom-[98px] -right-[224px] md:-bottom-[136px] md:-right-[234px] lg:-bottom-[120px] lg:-right-[160px] w-[460px] h-[460px] md:w-[460px] md:h-[460px] lg:w-[clamp(500px,36vw,680px)] lg:h-auto object-contain rotate-[118deg] pointer-events-none z-[6] drop-shadow-[0_12px_24px_rgba(50,15,20,0.22)]"
        />
      </motion.div>
    </section>
  );
}
