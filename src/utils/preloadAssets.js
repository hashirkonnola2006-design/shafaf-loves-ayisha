const SCREEN_ASSETS = {
  0: ['/assets/velvet-burgundy-1-800.webp', '/assets/gypsophila-corner-800.webp'],
  1: ['/assets/cream-paper-texture-800.webp', '/assets/wax-seal.svg'],
  2: ['/assets/cream-paper-texture-800.webp', '/assets/gypsophila-corner-800.webp'],
  3: [
    '/assets/hydrangea-burgundy-800.webp',
    '/assets/hydrangea-floret-1.webp',
    '/assets/hydrangea-floret-2.webp',
  ],
  4: ['/assets/gypsophila-corner-800.webp'],
  5: ['/assets/arch-building-800.webp'],
  6: ['/assets/lantern-petals-800.webp'],
  7: ['/assets/cream-paper-texture-800.webp'],
  8: ['/assets/gypsophila-corner-800.webp'],
  9: ['/assets/arch-bougainvillea-lantern-800.webp'],
  10: ['/assets/cream-paper-texture-800.webp'],
  11: ['/assets/velvet-burgundy-2-800.webp'],
};

const prefetched = new Set();

function prefetchImage(src) {
  if (prefetched.has(src)) return;
  prefetched.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  if (typeof img.decode === 'function') {
    img.decode().catch(() => {});
  }
}

/**
 * Progressively prefetches and decodes assets for upcoming screens
 * during browser idle time so every swipe renders instantaneously.
 */
export function prefetchUpcomingScreens(currentScreen) {
  const queue = [];
  for (let offset = 1; offset <= 3; offset++) {
    const idx = currentScreen + offset;
    const assets = SCREEN_ASSETS[idx];
    if (assets) {
      queue.push(...assets);
    }
  }

  const run = () => {
    queue.forEach(prefetchImage);
  };

  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 1200 });
    return () => window.cancelIdleCallback(id);
  }
  const timer = setTimeout(run, 220);
  return () => clearTimeout(timer);
}
