import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const VELVET_VARIANTS = {
  1: {
    desktop: '/assets/velvet-landscape-1.webp',
    mobile: '/assets/velvet-burgundy-1-800.webp',
    lqip: 'data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAAAQBQCdASooABcAPtFipk+oJaMiJWsxABoJYwDHMA5DhxoZMLjfdq+jfBid9QeLBXwAAP7wsuqtcfSY7NhIJQGMwCb4ElY3QesNPCXXYbjORWlu0+E84J6Ycn3kmSQdB9NEmGgCj2fBlDoQHwHasQrX3Fv/B49SPW77DYTBao1vfAAA',
  },
  2: {
    desktop: '/assets/velvet-landscape-2.webp',
    mobile: '/assets/velvet-burgundy-2-800.webp',
    lqip: 'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAABQBQCdASooABcAPtFkqlEoJSOipWgBABoJYwDNwBAsXmlACJDcisXiVk9G3/GS5+bJjAAA/vDt/pX29ex/WT5nyQ0FZgWVer4RDz8Pto98Xznq1BUwQn6SAfTBANHuv59EMdEb1HuHOIa5IpcAswBaYNjgTM7fMsEjTn8AAAA=',
  },
};

/**
 * Full-bleed dark burgundy velvet backdrop:
 * - Responsive <picture> serving 2560x1440 widescreen WebP on desktop (1024px+) and portrait WebP on mobile/tablet
 * - Instant blurred inline LQIP placeholder that cross-fades out once the full WebP loads
 * - SVG feTurbulence velvet pile overlay + fine anti-banding dithering grain
 * - Radial corner vignette, warm centered ambient glow behind hero monogram, and 20s slow light sweep
 * - Full-viewport 24px inset subtle hairline on desktop (1024px+)
 */
export function VelvetBackdrop({ variant = 1, showGlow = true }) {
  const prefersReducedMotion = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const asset = VELVET_VARIANTS[variant] || VELVET_VARIANTS[1];

  return (
    <>
      {/* Procedural Deep Velvet Gradient Base Fallback */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, #6b1220 0%, #440812 52%, #2a0509 100%)',
        }}
      />

      {/* Instant 0ms LQIP Blurred Placeholder */}
      <img
        src={asset.lqip}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-md pointer-events-none"
      />

      {/* High-Res Widescreen (Desktop) / Portrait (Mobile) Velvet Photograph */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none">
        <source media="(min-width: 1024px)" srcSet={asset.desktop} />
        <img
          src={asset.mobile}
          decoding="async"
          fetchPriority="high"
          onLoad={() => setLoaded(true)}
          alt=""
          aria-hidden="true"
          className={`w-full h-full object-cover object-center transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </picture>

      {/* SVG Velvet Fabric Pile & Anti-Banding Micro-Noise Overlay */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.09] mix-blend-overlay pointer-events-none"
      >
        <filter id={`velvetPile-${variant}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#velvetPile-${variant})`} />
      </svg>

      {/* Soft Center Warm Glow behind Monogram / Envelope */}
      {showGlow && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(255, 190, 170, 0.10) 0%, transparent 48%)',
          }}
        />
      )}

      {/* Slow 20s Ease-in-out Ambient Velvet Light Sweep */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-42%', '42%', '-42%'], opacity: [0.14, 0.24, 0.14] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-y-1/4 -left-1/2 w-[150%] pointer-events-none"
          style={{
            background:
              'linear-gradient(112deg, transparent 34%, rgba(255, 210, 185, 0.11) 50%, transparent 66%)',
          }}
        />
      )}

      {/* Radial Dark Corner Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 42%, rgba(0, 0, 0, 0.55) 100%)',
        }}
      />

      {/* Tablet Card Border Accent (<1024px) & Full-Viewport Desktop Inset Hairline (1024px+) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-6 rounded-[24px] lg:rounded-[4px] border border-[#C9A97E]/15 lg:border-[rgba(232,200,190,0.18)] pointer-events-none z-[5]"
      />
    </>
  );
}
