import React from 'react';

/**
 * Full-bleed warm cream cotton-paper surface:
 * Serves a native 2560x1440 landscape paper texture on desktop (1024px+) so there is
 * zero upscaling across 1366/1440/1920/2560 viewports, and 720x1280 portrait on mobile/tablet.
 */
export function CreamPaperBackdrop() {
  return (
    <>
      <picture className="absolute inset-0 w-full h-full pointer-events-none">
        <source media="(min-width: 1024px)" srcSet="/assets/cream-paper-landscape.webp" />
        <img
          src="/assets/cream-paper-texture-800.webp"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Subtle full-screen radial warm depth on widescreen monitors */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, transparent 55%, rgba(162, 132, 116, 0.14) 100%)',
        }}
      />
    </>
  );
}
