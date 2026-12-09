import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';

/**
 * Subtle letterpress-embossed pointed Moorish arch frame matching the reference design.
 */
function EmbossedArchFrame() {
  const outerArch =
    'M 34 540 L 34 195 C 34 134, 82 108, 126 80 C 160 58, 184 36, 195 16 C 206 36, 230 58, 264 80 C 308 108, 356 134, 356 195 L 356 540';
  const innerArch =
    'M 40 540 L 40 197 C 40 140, 86 114, 130 86 C 163 65, 186 44, 195 25 C 204 44, 227 65, 260 86 C 304 114, 350 140, 350 197 L 350 540';

  return (
    <svg
      viewBox="0 0 390 620"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="absolute inset-x-0 top-[56px] w-full h-[73%] z-[4] pointer-events-none"
    >
      <defs>
        <linearGradient id="archFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="68%" stopColor="white" stopOpacity="0.92" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="archMask">
          <rect x="0" y="0" width="390" height="620" fill="url(#archFade)" />
        </mask>
      </defs>

      <g mask="url(#archMask)">
        {/* Crisp light highlight shifted down-right for debossed letterpress depth */}
        <g transform="translate(1.2, 1.2)" opacity="0.65">
          <path d={outerArch} stroke="#FFFFFF" strokeWidth="1.25" />
          <path d={innerArch} stroke="#FFFFFF" strokeWidth="1.15" />
        </g>

        {/* Subtle warm recessed shadow groove */}
        <path d={outerArch} stroke="#B8A18F" strokeOpacity="0.58" strokeWidth="1.2" />
        <path d={innerArch} stroke="#B8A18F" strokeOpacity="0.52" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

/**
 * Screen 4: Couple Names ("SHAFAF & AYISHA") inside an embossed Moorish arch,
 * with corner burgundy hydrangea + white gypsophila accent and bottom-left florets & leaf shadow.
 */
export function Names() {
  const prefersReducedMotion = useReducedMotion();
  const { couple, screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[186px] bg-cream-paper-fallback overflow-hidden select-none px-6">
      {/* Cream Cotton Paper Background */}
      <img
        src="/assets/cream-paper-texture-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Embossed Letterpress Moorish Arch */}
      <EmbossedArchFrame />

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

        <div className="mt-10 flex flex-col items-center">
          <h2 className="font-serif-display text-[46px] sm:text-[50px] font-medium tracking-[0.22em] pl-[0.22em] text-[#440914] leading-none">
            {couple.groomName}
          </h2>

          <span className="font-serif-display italic text-[38px] text-[#440914] my-3.5 leading-none">
            {couple.connector}
          </span>

          <h2 className="font-serif-display text-[46px] sm:text-[50px] font-medium tracking-[0.22em] pl-[0.22em] text-[#440914] leading-none">
            {couple.brideName}
          </h2>
        </div>
      </motion.div>

      {/* Bottom-left soft dappled leaf shadow */}
      <svg
        viewBox="0 0 180 180"
        aria-hidden="true"
        className="absolute -bottom-4 -left-4 w-[170px] h-[170px] opacity-[0.075] blur-[4px] pointer-events-none z-[5]"
      >
        <path
          d="M-10 180 C30 140, 65 95, 115 55 C85 95, 55 140, 15 185 Z"
          fill="#4A2A20"
        />
        <path
          d="M-5 155 C20 110, 45 75, 85 35 C65 75, 40 115, 5 160 Z"
          fill="#4A2A20"
        />
        <path
          d="M25 185 C65 150, 100 120, 145 95 C115 125, 80 155, 45 190 Z"
          fill="#4A2A20"
        />
      </svg>

      {/* Two detached burgundy hydrangea florets resting bottom-left */}
      <img
        src="/assets/hydrangea-floret-1.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute bottom-[17%] left-[13%] w-[36px] h-[36px] object-contain rotate-[-14deg] pointer-events-none z-[6] drop-shadow-[2px_5px_5px_rgba(32,6,12,0.32)]"
      />
      <img
        src="/assets/hydrangea-floret-2.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute bottom-[10%] left-[23.5%] w-[32px] h-[32px] object-contain rotate-[18deg] pointer-events-none z-[6] drop-shadow-[2px_5px_5px_rgba(32,6,12,0.32)]"
      />

      {/* Delicate white baby's-breath peeking behind top-right of hydrangea (clear of AYISHA) */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute bottom-[114px] -right-[16px] w-[124px] h-[124px] object-contain rotate-[-24deg] opacity-95 sepia-[0.22] pointer-events-none z-[5]"
      />

      {/* Bottom-right large Burgundy Hydrangea Cluster hugging corner with leaves up-left */}
      <img
        src="/assets/hydrangea-burgundy-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-[104px] -right-[235px] w-[470px] h-[470px] object-contain rotate-[118deg] brightness-[0.94] contrast-[1.06] pointer-events-none z-[6] drop-shadow-[0_10px_22px_rgba(32,6,12,0.2)]"
      />
    </section>
  );
}
