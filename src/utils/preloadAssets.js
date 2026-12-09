const isDesktopViewport = () =>
  typeof window !== 'undefined' && window.innerWidth >= 1024;

const SCREEN_ASSETS = {
  0: ['/assets/velvet-burgundy-1-800.webp', '/assets/gypsophila-sprig-velvet.webp'],
  1: [
    '/assets/velvet-burgundy-1-800.webp',
    '/assets/cream-paper-texture-800.webp',
    '/assets/wax-seal.svg',
    '/assets/envelope-flap-lining.webp',
    '/assets/envelope-emboss-left.webp',
    '/assets/envelope-emboss-right.webp',
    '/assets/gypsophila-sprig-velvet.webp',
    '/assets/blossom-1.webp',
    '/assets/blossom-2.webp',
    '/assets/blossom-3.webp',
  ],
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

const DESKTOP_EXTRA_ASSETS = {
  0: ['/assets/velvet-landscape-1.webp'],
  2: ['/assets/cream-paper-landscape.webp'],
  3: ['/assets/hydrangea-corner-desktop.webp'],
  4: ['/assets/parents-gypsophila-hydrangea.webp', '/assets/parents-embossed-sprig.webp'],
  5: ['/assets/nikah-arch-landscape.webp'],
  6: ['/assets/countdown-lantern-landscape.webp'],
  7: ['/assets/wishes-fountain-pen.webp'],
  11: ['/assets/velvet-landscape-2.webp'],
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
 * Progressively prefetches upcoming screens first, then warms all remaining
 * screens during idle time so direct menu jumps also load instantaneously.
 */
export function prefetchUpcomingScreens(currentScreen) {
  const desktop = isDesktopViewport();
  const priorityQueue = [];
  for (let offset = 1; offset <= 3; offset++) {
    const assets = SCREEN_ASSETS[currentScreen + offset];
    if (assets) priorityQueue.push(...assets);
    if (desktop && DESKTOP_EXTRA_ASSETS[currentScreen + offset]) {
      priorityQueue.push(...DESKTOP_EXTRA_ASSETS[currentScreen + offset]);
    }
  }

  const remainingQueue = [];
  Object.entries(SCREEN_ASSETS).forEach(([idx, assets]) => {
    const n = Number(idx);
    if (n !== currentScreen && (n < currentScreen || n > currentScreen + 3)) {
      remainingQueue.push(...assets);
      if (desktop && DESKTOP_EXTRA_ASSETS[n]) {
        remainingQueue.push(...DESKTOP_EXTRA_ASSETS[n]);
      }
    }
  });

  const runPriority = () => priorityQueue.forEach(prefetchImage);
  const runRemaining = () => remainingQueue.forEach(prefetchImage);

  let idleId = null;
  let timerId = null;
  let remTimerId = null;

  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    idleId = window.requestIdleCallback(
      () => {
        runPriority();
        remTimerId = setTimeout(runRemaining, 500);
      },
      { timeout: 1000 }
    );
    return () => {
      if (idleId !== null) window.cancelIdleCallback(idleId);
      if (remTimerId) clearTimeout(remTimerId);
    };
  }

  timerId = setTimeout(() => {
    runPriority();
    remTimerId = setTimeout(runRemaining, 500);
  }, 200);

  return () => {
    if (timerId) clearTimeout(timerId);
    if (remTimerId) clearTimeout(remTimerId);
  };
}
