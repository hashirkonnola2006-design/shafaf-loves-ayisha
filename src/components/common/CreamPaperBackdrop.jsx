import React from 'react';

/**
 * Seamless warm ivory stationery surface shared across continuous-scroll sections.
 * Keeps top and bottom boundary rows pixel-identical (#f3e9df center / #efe3d7 sides)
 * with zero vertical vignette seams between adjacent cream sections.
 */
export function CreamPaperBackdrop() {
  return (
    <>
      {/* Unified Edge-to-Edge Ivory Cotton Base (horizontal warmth only — zero vertical seams!) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #ede0d3 0%, #f3e9df 15%, #f4ebe2 50%, #f3e9df 85%, #ede0d3 100%)',
        }}
      />

      {/* Mobile & Tablet (<1024px) Textured Cotton Paper smoothly feathered at top & bottom */}
      <img
        src="/assets/cream-paper-texture-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-80 lg:opacity-[0.10] pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 14%, black 24%, black 76%, rgba(0,0,0,0.85) 86%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 14%, black 24%, black 76%, rgba(0,0,0,0.85) 86%, transparent 100%)',
        }}
      />

      {/* Subtle Left & Right Horizontal Vignette only (keeps top/bottom boundaries 100% seamless) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(120,80,70,0.065) 0%, transparent 18%, transparent 82%, rgba(120,80,70,0.065) 100%)',
        }}
      />
    </>
  );
}
