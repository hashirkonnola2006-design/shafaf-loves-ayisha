import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { INVITATION_CONFIG } from './config';
import { HeaderBar } from './components/common/HeaderBar';
import { CreamPaperBackdrop } from './components/common/CreamPaperBackdrop';
import './opening.css';
import { Cover } from './components/screens/Cover';
import { Envelope } from './components/screens/Envelope';
import { ambientAudio } from './utils/audioPlayer';

const DrawerMenu = lazy(() => import('./components/common/DrawerMenu').then((m) => ({ default: m.DrawerMenu })));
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

  const [currentScreen, setCurrentScreen] = useState(0);
  const [readyScreens, setReadyScreens] = useState(() => new Set([0, 1]));
  const [headerScreen, setHeaderScreen] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(
    INVITATION_CONFIG.audio.enabledByDefault
  );
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  const scrollContainerRef = useRef(null);
  const sectionRefs = useRef([]);
  const rafRef = useRef(null);
  const geometryRef = useRef(null);
  const activeIndices = useRef([0, 0, false]);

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

  // All section bounds stay stable between resizes. Scrolling reads cached
  // numbers instead of measuring 12 DOM nodes and scheduling React each frame.
  const syncActiveSection = useCallback(() => {
    const container = scrollContainerRef.current;
    const geometry = geometryRef.current;
    if (!container || !geometry) return;
    const y = container.scrollTop;
    const center = y + geometry.viewport / 2;
    const header = y + 44;
    const nearest = (position) => {
      const idx = geometry.ends.findIndex((end) => position < end);
      return idx === -1 ? Math.max(0, geometry.ends.length - 1) : idx;
    };
    const visible = nearest(center);
    const top = nearest(header);
    const scrolled = y > 28;
    const previous = activeIndices.current;
    if (visible !== previous[0]) {
      loadNearbyScreens(visible);
      setCurrentScreen(visible);
    }
    if (top !== previous[1]) setHeaderScreen(top);
    if (scrolled !== previous[2]) setIsScrolled(scrolled);
    activeIndices.current = [visible, top, scrolled];
  }, [loadNearbyScreens]);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncActiveSection();
    });
  }, [syncActiveSection]);

  useEffect(() => {
    const measure = () => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const viewport = container.clientHeight || window.innerHeight;
      const top = container.getBoundingClientRect().top;
      const scroll = container.scrollTop;
      geometryRef.current = {
        viewport,
        ends: sectionRefs.current.filter(Boolean).map((el) => el.getBoundingClientRect().bottom - top + scroll),
      };
      syncActiveSection();
    };
    measure();
    window.addEventListener('resize', measure);
    // The Wishes card can grow with long messages, form feedback, or larger text.
    let observer;
    if (typeof ResizeObserver !== 'undefined' && sectionRefs.current[7]) {
      observer = new ResizeObserver(measure);
      observer.observe(sectionRefs.current[7]);
    }
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [syncActiveSection, envelopeOpened]);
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
      const clamped = Math.max(0, Math.min(envelopeOpened ? TOTAL_SCREENS - 1 : 1, targetIndex));
      const targetEl = sectionRefs.current[clamped];
      if (targetEl && immediate && scrollContainerRef.current) {
        // A direct scroll offset avoids the async smooth-scroll handoff on iOS.
        const container = scrollContainerRef.current;
        container.scrollTop += targetEl.getBoundingClientRect().top - container.getBoundingClientRect().top;
      } else if (targetEl) {
        targetEl.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      loadNearbyScreens(clamped);
      setCurrentScreen(clamped);
    },
    [loadNearbyScreens, envelopeOpened]
  );

  const handleTapCover = useCallback(() => {
    goToScreen(1, true);
    sectionRefs.current[1]?.querySelector('.opening-mail__envelope')?.focus({ preventScroll: true });
  }, [goToScreen]);

  const handleEnvelopeNext = useCallback(() => {
    if (envelopeOpened) {
      goToScreen(2);
      sectionRefs.current[2]?.focus({ preventScroll: true });
      return;
    }
    loadNearbyScreens(2);
    setEnvelopeOpened(true);
  }, [envelopeOpened, goToScreen, loadNearbyScreens]);

  // Mount the invitation only after the opening animation finishes. Until then
  // the actual scroll boundary is the envelope, rather than a touch-event trap.
  useEffect(() => {
    if (!envelopeOpened) return;
    const target = sectionRefs.current[2];
    if (!target) return;
    const frame = requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      });
      target.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [envelopeOpened]);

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

  // Same-paper sections share the existing ivory backdrop. Only draw a divider
  // where the adjoining artwork changes at that breakpoint.
  const sections = [
    { id: 'cover', overflowClass: 'overflow-hidden', render: () => <Cover onNext={handleTapCover} /> },
    {
      id: 'envelope',
      overflowClass: 'overflow-hidden',
      render: () => (
        <Envelope
          onNext={handleEnvelopeNext}
        />
      ),
    },
    { id: 'bismillah', divider: 'block', overflowClass: 'overflow-hidden z-[3]', render: () => <Bismillah /> },
    { id: 'names', overflowClass: 'overflow-hidden z-[5]', render: () => <Names /> },
    { id: 'parents', overflowClass: 'overflow-hidden z-[4]', render: () => <Parents /> },
    { id: 'nikah', divider: 'hidden lg:block', overflowClass: 'overflow-hidden z-[2]', render: () => <Nikah /> },
    { id: 'countdown', divider: 'block md:hidden lg:block', overflowClass: 'overflow-hidden z-[2]', render: () => <Countdown active={Math.abs(currentScreen - 6) <= 1} /> },
    { id: 'wishes', divider: 'block md:hidden lg:block', overflowClass: 'overflow-hidden z-[4]', render: () => <Wishes /> },
    { id: 'rsvp', overflowClass: 'overflow-hidden z-[4]', render: () => <Rsvp /> },
    { id: 'story', divider: 'block md:hidden', overflowClass: 'overflow-hidden z-[2]', render: () => <Story /> },
    { id: 'dua', divider: 'block md:hidden', overflowClass: 'overflow-hidden z-[3]', render: () => <Dua /> },
    { id: 'thankyou', divider: 'block', overflowClass: 'overflow-hidden z-[5]', render: () => <ThankYou /> },
  ];

  const renderSection = (section, idx) => (
    <div
      key={section.id}
      id={`section-${section.id}`}
      data-screen-index={idx}
      tabIndex={idx === 2 ? -1 : undefined}
      ref={(el) => {
        sectionRefs.current[idx] = el;
      }}
      className={`relative w-full shrink-0 ${section.id === 'wishes' ? 'h-auto min-h-[660px] supports-[height:100dvh]:min-h-[max(660px,100dvh)]' : 'h-screen supports-[height:100dvh]:h-[100dvh]'} ${idx > 1 ? 'min-h-[660px]' : ''} ${section.overflowClass}`}
    >
      {section.divider && (
        <div
          aria-hidden="true"
          data-section-divider
          className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-[#8a6556]/30 ${section.divider}`}
        />
      )}
      {readyScreens.has(idx) && <Suspense fallback={null}>{section.render()}</Suspense>}
    </div>
  );

  return (
    <div className="fixed inset-0 w-screen h-screen supports-[height:100dvh]:h-[100dvh] overflow-clip bg-[#2a0509]">
      {/* Ivory paper backdrop behind individual sections */}
      <CreamPaperBackdrop />

      <HeaderBar
        isDark={headerIsDark}
        rightDark={headerIsDark}
        hideLogo={false}
        isScrolled={isScrolled && headerScreen > 1}
        currentScreen={currentScreen}
        onNavigate={goToScreen}
        musicEnabled={musicEnabled}
        onToggleMusic={handleToggleMusic}
        menuOpen={menuOpen}
        invitationLocked={!envelopeOpened}
        onOpenMenu={() => { setMenuLoaded(true); setMenuOpen(true); }}
      />

      {/* Continuous vertical scroll experience across all 12 full-bleed sections */}
      <main
        id="invitation-scroll"
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="fixed inset-0 w-screen h-screen supports-[height:100dvh]:h-[100dvh] overflow-y-auto overflow-x-hidden overscroll-y-contain"
      >
        <div className="relative isolate" data-opening-velvet>
          <div aria-hidden="true" className="opening-cloth">
            <picture>
              <source media="(min-width: 800px)" srcSet="/assets/velvet-landscape-1.webp" />
              <img src="/assets/opening-velvet-mobile.webp" decoding="async" fetchPriority="high" alt="" />
            </picture>
          </div>
          {sections.slice(0, 2).map(renderSection)}
        </div>
        {envelopeOpened && sections.slice(2).map((section, idx) => renderSection(section, idx + 2))}
      </main>

      {menuLoaded && <Suspense fallback={null}><DrawerMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentScreen={currentScreen}
        onNavigate={goToScreen}
        musicEnabled={musicEnabled}
        onToggleMusic={handleToggleMusic}
        availableScreensCount={TOTAL_SCREENS}
      /></Suspense>}
    </div>
  );
}
