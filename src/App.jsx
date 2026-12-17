import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from './config';
import { HeaderBar } from './components/common/HeaderBar';
import { DrawerMenu } from './components/common/DrawerMenu';
import { CreamPaperBackdrop } from './components/common/CreamPaperBackdrop';
import './opening.css';
import { Cover } from './components/screens/Cover';
import { Envelope } from './components/screens/Envelope';
import { ambientAudio } from './utils/audioPlayer';

const Bismillah = lazy(() => import('./components/screens/Bismillah').then((m) => ({ default: m.Bismillah })));
const Names = lazy(() => import('./components/screens/Names').then((m) => ({ default: m.Names })));
const Parents = lazy(() => import('./components/screens/Parents').then((m) => ({ default: m.Parents })));
const Nikah = lazy(() => import('./components/screens/Nikah').then((m) => ({ default: m.Nikah })));
const Countdown = lazy(() => import('./components/screens/Countdown').then((m) => ({ default: m.Countdown })));
const Wishes = lazy(() => import('./components/screens/Wishes').then((m) => ({ default: m.Wishes })));
const Rsvp = lazy(() => import('./components/screens/Rsvp').then((m) => ({ default: m.Rsvp })));
const Story = lazy(() => import('./components/screens/Story').then((m) => ({ default: m.Story })));
const Dua = lazy(() => import('./components/screens/Dua').then((m) => ({ default: m.Dua })));
const ThankYou = lazy(() => import('./components/screens/ThankYou').then((m) => ({ default: m.ThankYou })));

const DARK_SCREEN_INDICES = new Set([0, 1, 11]);
const TOTAL_SCREENS = 12;

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [currentScreen, setCurrentScreen] = useState(0);
  const [readyScreens, setReadyScreens] = useState(() => new Set([0, 1]));
  const [headerScreen, setHeaderScreen] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(
    INVITATION_CONFIG.audio.enabledByDefault
  );
  const [envelopeAutoToken, setEnvelopeAutoToken] = useState(0);

  const scrollContainerRef = useRef(null);
  const sectionRefs = useRef([]);
  const rafRef = useRef(null);

  // Keep section geometry stable; load the current screen and its neighbours only.
  // Keep previously opened screens mounted so wishes and RSVP input are preserved.
  const loadNearbyScreens = useCallback((screenIndex) => {
    setReadyScreens((previous) => {
      const next = new Set(previous);
      for (let i = Math.max(0, screenIndex - 1); i <= Math.min(TOTAL_SCREENS - 1, screenIndex + 1); i++) {
        next.add(i);
      }
      return next.size === previous.size ? previous : next;
    });
  }, []);

  // Sync active section & header dark-light contrast as the user scrolls continuously
  const syncActiveSection = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const vh = container.clientHeight || window.innerHeight;
    const centerY = vh * 0.5;
    const topSampleY = 44;

    let bestCenterIdx = 0;
    let bestCenterDist = Infinity;
    let topIdx = 0;

    for (let i = 0; i < TOTAL_SCREENS; i++) {
      const el = sectionRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const mid = rect.top + rect.height * 0.5;
      const dist = Math.abs(mid - centerY);
      if (dist < bestCenterDist) {
        bestCenterDist = dist;
        bestCenterIdx = i;
      }
      if (rect.top <= topSampleY && rect.bottom > topSampleY) {
        topIdx = i;
      }
    }

    loadNearbyScreens(bestCenterIdx);
    setCurrentScreen((prev) => (prev === bestCenterIdx ? prev : bestCenterIdx));
    setHeaderScreen((prev) => (prev === topIdx ? prev : topIdx));
    const scrolledNow = container.scrollTop > 28;
    setIsScrolled((prev) => (prev === scrolledNow ? prev : scrolledNow));
  }, [loadNearbyScreens]);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncActiveSection();
    });
  }, [syncActiveSection]);

  useEffect(() => {
    syncActiveSection();
    window.addEventListener('resize', syncActiveSection);
    return () => {
      window.removeEventListener('resize', syncActiveSection);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [syncActiveSection]);

  // Close drawer with Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const goToScreen = useCallback(
    (targetIndex, immediate = false) => {
      const clamped = Math.max(0, Math.min(TOTAL_SCREENS - 1, targetIndex));
      const targetEl = sectionRefs.current[clamped];
      if (targetEl && immediate && scrollContainerRef.current) {
        // A direct scroll offset avoids the async smooth-scroll handoff on iOS.
        const container = scrollContainerRef.current;
        container.scrollTop += targetEl.getBoundingClientRect().top - container.getBoundingClientRect().top;
      } else if (targetEl) {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      loadNearbyScreens(clamped);
      setCurrentScreen(clamped);
    },
    [prefersReducedMotion, loadNearbyScreens]
  );

  const handleTapCover = useCallback(() => {
    setEnvelopeAutoToken((t) => t + 1);
    goToScreen(1, true);
  }, [goToScreen]);

  const handleEnvelopeNext = useCallback(() => goToScreen(2), [goToScreen]);

  const handleToggleMusic = () => {
    setMusicEnabled((prev) => {
      const next = !prev;
      if (next) {
        ambientAudio.start(INVITATION_CONFIG.audio.src);
      } else {
        ambientAudio.stop();
      }
      return next;
    });
  };

  const headerIsDark = DARK_SCREEN_INDICES.has(headerScreen);
  const mobileStoryTop = headerScreen === 9;

  const sections = [
    { id: 'cover', overflowClass: 'overflow-hidden', render: () => <Cover onNext={handleTapCover} /> },
    {
      id: 'envelope',
      overflowClass: 'overflow-hidden',
      render: () => (
        <Envelope
          autoAdvanceToken={envelopeAutoToken}
          onNext={handleEnvelopeNext}
        />
      ),
    },
    { id: 'bismillah', overflowClass: 'overflow-hidden z-[3]', render: () => <Bismillah /> },
    { id: 'names', overflowClass: 'overflow-hidden z-[5]', render: () => <Names /> },
    { id: 'parents', overflowClass: 'overflow-hidden z-[4]', render: () => <Parents /> },
    { id: 'nikah', overflowClass: 'overflow-hidden z-[2]', render: () => <Nikah /> },
    { id: 'countdown', overflowClass: 'overflow-hidden z-[2]', render: () => <Countdown active={Math.abs(currentScreen - 6) <= 1} /> },
    { id: 'wishes', overflowClass: 'overflow-hidden z-[4]', render: () => <Wishes /> },
    { id: 'rsvp', overflowClass: 'overflow-hidden z-[4]', render: () => <Rsvp /> },
    { id: 'story', overflowClass: 'overflow-hidden z-[2]', render: () => <Story /> },
    { id: 'dua', overflowClass: 'overflow-hidden z-[3]', render: () => <Dua /> },
    { id: 'thankyou', overflowClass: 'overflow-hidden z-[5]', render: () => <ThankYou /> },
  ];

  const renderSection = (section, idx) => (
    <div
      key={section.id}
      id={`section-${section.id}`}
      data-screen-index={idx}
      ref={(el) => {
        sectionRefs.current[idx] = el;
      }}
      className={`relative w-full h-screen supports-[height:100dvh]:h-[100dvh] min-h-[660px] shrink-0 ${section.overflowClass}`}
    >
      {idx > 1 && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-[#8a6556]/30" />
      )}
      {readyScreens.has(idx) && <Suspense fallback={null}>{section.render()}</Suspense>}
    </div>
  );

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] overflow-clip bg-[#2a0509]">
      {/* Ivory paper backdrop behind individual sections */}
      <CreamPaperBackdrop />

      <HeaderBar
        isDark={headerIsDark}
        rightDark={headerIsDark}
        mobileRightDark={mobileStoryTop}
        hideLogo={false}
        isScrolled={isScrolled && headerScreen > 1}
        currentScreen={currentScreen}
        onNavigate={goToScreen}
        musicEnabled={musicEnabled}
        onToggleMusic={handleToggleMusic}
        onOpenMenu={() => setMenuOpen(true)}
      />

      {/* Continuous vertical scroll experience across all 12 full-bleed sections */}
      <main
        id="invitation-scroll"
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="fixed inset-0 w-screen h-[100dvh] overflow-y-auto overflow-x-hidden overscroll-y-contain"
      >
        <div className="relative isolate" data-opening-velvet>
          <div aria-hidden="true" className="opening-cloth">
            <picture>
              <source media="(min-width: 800px)" srcSet="/assets/velvet-landscape-1.webp" />
              <img src="/assets/velvet-burgundy-1-800.webp" decoding="async" fetchPriority="high" alt="" />
            </picture>
          </div>
          {sections.slice(0, 2).map(renderSection)}
        </div>
        {sections.slice(2).map((section, idx) => renderSection(section, idx + 2))}
      </main>

      <DrawerMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentScreen={currentScreen}
        onNavigate={goToScreen}
        musicEnabled={musicEnabled}
        onToggleMusic={handleToggleMusic}
        availableScreensCount={TOTAL_SCREENS}
      />
    </div>
  );
}
