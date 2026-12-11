import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from './config';
import { HeaderBar } from './components/common/HeaderBar';
import { DrawerMenu } from './components/common/DrawerMenu';
import { PaginationDots } from './components/common/PaginationDots';
import { Cover } from './components/screens/Cover';
import { Envelope } from './components/screens/Envelope';
import { Bismillah } from './components/screens/Bismillah';
import { Names } from './components/screens/Names';
import { Parents } from './components/screens/Parents';
import { Nikah } from './components/screens/Nikah';
import { Countdown } from './components/screens/Countdown';
import { Wishes } from './components/screens/Wishes';
import { Rsvp } from './components/screens/Rsvp';
import { Story } from './components/screens/Story';
import { Dua } from './components/screens/Dua';
import { ThankYou } from './components/screens/ThankYou';
import { ambientAudio } from './utils/audioPlayer';
import { prefetchUpcomingScreens } from './utils/preloadAssets';

const DARK_SCREEN_INDICES = new Set([0, 1, 11]);
const TOTAL_SCREENS = 12;

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [currentScreen, setCurrentScreen] = useState(0);
  const [headerScreen, setHeaderScreen] = useState(0);
  const [bottomScreen, setBottomScreen] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(
    INVITATION_CONFIG.audio.enabledByDefault
  );
  const [envelopeAutoToken, setEnvelopeAutoToken] = useState(0);

  const scrollContainerRef = useRef(null);
  const sectionRefs = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    return prefetchUpcomingScreens(currentScreen);
  }, [currentScreen]);

  // Sync active section & top/bottom dark-light contrast as the user scrolls continuously
  const syncActiveSection = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const vh = container.clientHeight || window.innerHeight;
    const centerY = vh * 0.5;
    const topSampleY = 44;
    const bottomSampleY = Math.max(topSampleY + 1, vh - 36);

    let bestCenterIdx = 0;
    let bestCenterDist = Infinity;
    let topIdx = 0;
    let bottomIdx = 0;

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
      if (rect.top <= bottomSampleY && rect.bottom > bottomSampleY) {
        bottomIdx = i;
      }
    }

    setCurrentScreen((prev) => (prev === bestCenterIdx ? prev : bestCenterIdx));
    setHeaderScreen((prev) => (prev === topIdx ? prev : topIdx));
    setBottomScreen((prev) => (prev === bottomIdx ? prev : bottomIdx));
    const scrolledNow = container.scrollTop > 28;
    setIsScrolled((prev) => (prev === scrolledNow ? prev : scrolledNow));
  }, []);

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
    (targetIndex) => {
      const clamped = Math.max(0, Math.min(TOTAL_SCREENS - 1, targetIndex));
      const targetEl = sectionRefs.current[clamped];
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      setCurrentScreen(clamped);
    },
    [prefersReducedMotion]
  );

  const handleTapCover = useCallback(() => {
    setEnvelopeAutoToken((t) => t + 1);
    goToScreen(1);
  }, [goToScreen]);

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
  const dotsIsDark = DARK_SCREEN_INDICES.has(bottomScreen);
  const mobileStoryBottom = bottomScreen === 9;

  const sections = [
    { id: 'cover', render: () => <Cover onNext={handleTapCover} /> },
    {
      id: 'envelope',
      render: () => (
        <Envelope
          autoAdvanceToken={envelopeAutoToken}
          onNext={() => goToScreen(2)}
        />
      ),
    },
    { id: 'bismillah', render: () => <Bismillah /> },
    { id: 'names', render: () => <Names /> },
    { id: 'parents', render: () => <Parents /> },
    { id: 'nikah', render: () => <Nikah /> },
    { id: 'countdown', render: () => <Countdown /> },
    { id: 'wishes', render: () => <Wishes /> },
    { id: 'rsvp', render: () => <Rsvp /> },
    { id: 'story', render: () => <Story /> },
    { id: 'dua', render: () => <Dua /> },
    { id: 'thankyou', render: () => <ThankYou /> },
  ];

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] overflow-clip bg-[#2a0509]">
      <HeaderBar
        isDark={headerIsDark}
        rightDark={headerIsDark}
        mobileRightDark={mobileStoryTop}
        hideLogo={headerScreen === 0}
        isScrolled={isScrolled}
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
        className={`fixed inset-0 w-screen h-[100dvh] overflow-y-auto overflow-x-hidden overscroll-y-contain ${
          prefersReducedMotion ? '' : 'scroll-smooth'
        }`}
      >
        {sections.map((section, idx) => (
          <div
            key={section.id}
            id={`section-${section.id}`}
            data-screen-index={idx}
            ref={(el) => {
              sectionRefs.current[idx] = el;
            }}
            className="relative w-full h-[100dvh] min-h-[660px] shrink-0 overflow-hidden"
          >
            {section.render()}
          </div>
        ))}
      </main>

      <PaginationDots
        screenIndex={currentScreen}
        totalScreens={TOTAL_SCREENS}
        onNavigate={goToScreen}
        isDark={dotsIsDark}
        mobileDark={mobileStoryBottom}
      />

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
