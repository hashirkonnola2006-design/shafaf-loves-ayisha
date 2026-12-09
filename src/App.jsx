import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
  const [direction, setDirection] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(
    INVITATION_CONFIG.audio.enabledByDefault
  );

  const lockRef = useRef(false);
  const touchStartYRef = useRef(null);

  useEffect(() => {
    return prefetchUpcomingScreens(currentScreen);
  }, [currentScreen]);

  const goToScreen = useCallback(
    (targetIndex) => {
      const clamped = Math.max(0, Math.min(TOTAL_SCREENS - 1, targetIndex));
      if (clamped === currentScreen) return;
      setDirection(clamped > currentScreen ? 1 : -1);
      setCurrentScreen(clamped);
    },
    [currentScreen]
  );

  const stepScreen = useCallback(
    (delta) => {
      if (lockRef.current || menuOpen) return;
      const next = currentScreen + delta;
      if (next < 0 || next >= TOTAL_SCREENS) return;
      lockRef.current = true;
      goToScreen(next);
      setTimeout(() => {
        lockRef.current = false;
      }, 480);
    },
    [currentScreen, goToScreen, menuOpen]
  );

  // Keyboard navigation (ArrowUp / ArrowDown / PageUp / PageDown)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepScreen(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepScreen(-1);
      } else if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, stepScreen]);

  // Mouse wheel navigation (debounced for trackpads)
  const handleWheel = (e) => {
    if (menuOpen) return;
    if (Math.abs(e.deltaY) < 24) return;
    stepScreen(e.deltaY > 0 ? 1 : -1);
  };

  // Touch swipe up/down
  const handleTouchStart = (e) => {
    if (menuOpen) return;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (menuOpen || touchStartYRef.current === null) return;
    const deltaY = touchStartYRef.current - e.changedTouches[0].clientY;
    touchStartYRef.current = null;
    if (Math.abs(deltaY) < 42) return;
    stepScreen(deltaY > 0 ? 1 : -1);
  };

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

  const isDarkScreen = DARK_SCREEN_INDICES.has(currentScreen);
  // Screen 10 (Story, index 9) has dark bougainvillea top-right over bright arch top-left
  const isRightDark = isDarkScreen || currentScreen === 9;

  // Simultaneous smooth slide + fade transitions (no empty flash between screens)
  const screenVariants = {
    enter: (dir) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            y: dir > 0 ? '14%' : '-14%',
            scale: 0.985,
          },
    center: {
      opacity: 1,
      y: '0%',
      scale: 1,
      zIndex: 2,
    },
    exit: (dir) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            y: dir > 0 ? '-10%' : '10%',
            scale: 0.985,
            zIndex: 1,
          },
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 0:
        return <Cover onNext={() => goToScreen(1)} />;
      case 1:
        return <Envelope onNext={() => goToScreen(2)} />;
      case 2:
        return <Bismillah />;
      case 3:
        return <Names />;
      case 4:
        return <Parents />;
      case 5:
        return <Nikah />;
      case 6:
        return <Countdown />;
      case 7:
        return <Wishes />;
      case 8:
        return <Rsvp />;
      case 9:
        return <Story />;
      case 10:
        return <Dua />;
      case 11:
        return <ThankYou />;
      default:
        return <Cover onNext={() => goToScreen(1)} />;
    }
  };

  return (
    <div className="relative w-screen h-[100dvh] flex items-center justify-center overflow-hidden bg-[#D9C8BA]">
      {/* Desktop Soft Blurred Beige Backdrop */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 22% 24%, #EFE3D8 0%, #D9C8BA 48%, #C7B2A3 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#F3E9E0]/60 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#5A1220]/15 blur-3xl pointer-events-none"
      />

      {/* Mobile-first Phone-Width Frame (390x844 baseline, max-width 430px on desktop) */}
      <main
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-full md:w-[min(100vw,430px)] md:max-w-[430px] md:h-[min(94dvh,860px)] md:rounded-[28px] overflow-hidden shadow-none md:shadow-[0_28px_80px_rgba(45,10,16,0.28)] md:ring-1 md:ring-[#5A1220]/10 bg-[#3F0B16]"
      >
        <HeaderBar
          isDark={isDarkScreen}
          rightDark={isRightDark}
          hideLogo={currentScreen === 0}
          onOpenMenu={() => setMenuOpen(true)}
        />

        <div className="relative w-full h-full">
          <AnimatePresence initial={false} mode="sync" custom={direction}>
            <motion.div
              key={currentScreen}
              custom={direction}
              variants={screenVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.56,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0 w-full h-full will-change-transform"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        <PaginationDots
          screenIndex={currentScreen}
          onNavigate={goToScreen}
          isDark={isDarkScreen || currentScreen === 9}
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
      </main>
    </div>
  );
}
