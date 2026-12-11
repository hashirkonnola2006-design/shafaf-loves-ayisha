import React, { useId } from 'react';

/**
 * Even warm ivory paper surface:
 * - Mobile & Tablet (<1024px): keeps the cozy warm portrait cotton-paper texture.
 * - Desktop (1024px+): clean, blotch-free fine ivory paper gradient (#f3e9df -> #efe3d7)
 *   layered with crisp high-frequency SVG feTurbulence grain (baseFrequency 0.9, 2 octaves,
 *   5.5% opacity multiply) and a very soft radial edge vignette.
 */
export function CreamPaperBackdrop() {
  const filterId = useId();

  return (
    <>
      {/* Mobile & Tablet (<1024px) */}
      <img
        src="/assets/cream-paper-texture-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="lg:hidden absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Desktop (1024px+) Clean, Fine, Even Ivory Paper Base (#f3e9df -> #efe3d7) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, #f3e9df 0%, #f1e6db 62%, #efe3d7 100%)',
        }}
      />

      {/* Fine High-Frequency Cotton Paper Fiber Grain (baseFrequency 0.9, 2 octaves, multiply) */}
      <svg
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 w-full h-full opacity-[0.055] mix-blend-multiply pointer-events-none"
      >
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>

      {/* Very Soft Ambient Vignette */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(120, 80, 70, 0.08) 100%)',
        }}
      />
    </>
  );
}
