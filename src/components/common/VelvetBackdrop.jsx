import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const VELVET_VARIANTS = {
  1: {
    desktop: '/assets/velvet-landscape-1.webp',
    mobile: '/assets/velvet-burgundy-1-800.webp',
    lqip: 'data:image/webp;base64,UklGRgoBAABXRUJQVlA4IP4AAABQBwCdASooABcAPtFYpk4oJKOiMBVYAQAaCUAYoW6ZnYozAN7j8WunkSean9NrUFDe96SuZlrRIEknoMRKFx5krYAAAP71dFHk3UitGVnGFN71H9dIC55Dp0RuSd5P8kIWE84K0vRq8Ftcqa2L5UdPUBzXA7bHuGbVTEwcOnI6W62BK0T7q3IPASFycHoTrqL1xTlYAExdTQTUL3wbGbPRPR6FtiHCuzHJm1tHIQiFO2hhzFQ5bjISYs1OYPsXkXEeOXo8GiiA+veKW0NaqSJNwfo5nQG8wYNhPiIv88yW/0WDKCRygoIvC8yb/k+ArJ2S0DlV4IeDDV6lguAAAA==',
  },
  2: {
    desktop: '/assets/velvet-landscape-2.webp',
    mobile: '/assets/velvet-burgundy-2-800.webp',
    lqip: 'data:image/webp;base64,UklGRgQBAABXRUJQVlA4IPgAAACwBwCdASooABcAPs1WokunpKMhqq348BmJYgC7IQC6Y57cnPwkC+IV727bnP/OlSexfxj5jLR8IUVjXIPXEv1pRyzPZCwAAP7ysV4wYGJIKCVbz+MHsOhMjiqGSQa0lN2Ua65WpcoNlvu/F4Vj6Du6sJ7iMSuHOa2lOQgkS46xbzpZfn7e/0Folqzc9WSAxsYy7RqS2Ph2dgTw93zMoCH9mtdoO+gMCN3XBCf9/1Y28jLQKoV9Sg9nioSjlaFpQA1SO+KZW3OPTrOXRckClQAOfkab7Pd/vuHlULrcA8YcOYcrBP03EXe+UBRzlBExZNuErKG/tOAAAA==',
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
export function VelvetBackdrop({
  variant = 1,
  showGlow = true,
  topFade = false,
  bottomFade = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const filterId = useId();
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

      {/* High-Res Widescreen (Desktop & Landscape Tablet) / Portrait Velvet Photograph */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none">
        <source
          media="(min-width: 1024px), (min-width: 768px) and (orientation: landscape)"
          srcSet={asset.desktop}
        />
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

      {/* Ultra-Subtle Anti-Banding Micro-Dither (never overpowers fine silk velvet pile) */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.022] mix-blend-overlay pointer-events-none"
      >
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.95"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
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

      {topFade && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[130px] pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, #160205 0%, rgba(22, 2, 5, 0.72) 42%, transparent 100%)',
          }}
        />
      )}

      {bottomFade && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[130px] pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, #160205 0%, rgba(22, 2, 5, 0.72) 42%, transparent 100%)',
          }}
        />
      )}
    </>
  );
}
