import { lazy, Suspense, useEffect, useState } from 'react';
import { invitationConfig } from './config';
import { audioController } from './utils/audio';
import { CoverSection } from './components/CoverSection';
import { EnvelopeSection } from './components/EnvelopeSection';
import { BismillahSection } from './components/BismillahSection';
import { HeroSection } from './components/HeroSection';

const DateScratchSection = lazy(() =>
  import('./components/DateScratchSection').then((m) => ({ default: m.DateScratchSection }))
);
const TimelineSection = lazy(() =>
  import('./components/TimelineSection').then((m) => ({ default: m.TimelineSection }))
);
const CountdownSection = lazy(() =>
  import('./components/CountdownSection').then((m) => ({ default: m.CountdownSection }))
);
const LocationFooterSection = lazy(() =>
  import('./components/LocationFooterSection').then((m) => ({ default: m.LocationFooterSection }))
);
const DuaSection = lazy(() =>
  import('./components/DuaSection').then((m) => ({ default: m.DuaSection }))
);
const ThankYouSection = lazy(() =>
  import('./components/ThankYouSection').then((m) => ({ default: m.ThankYouSection }))
);

const NAV_LINKS = [
  { id: 'cover', label: 'Cover' },
  { id: 'envelope', label: 'Envelope' },
  { id: 'bismillah', label: 'Bismillah' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'the-date', label: 'The Date' },
  { id: 'event-details', label: 'Order of the Day' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'location', label: 'Venue & Map' },
  { id: 'dua', label: 'Dua' },
  { id: 'thank-you', label: 'Thank You' },
];

export default function App() {
  const [headerTheme, setHeaderTheme] = useState<'burgundy' | 'ivory'>('burgundy');
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [envelopeTrigger, setEnvelopeTrigger] = useState(0);

  // Adapt transparent overlay header color based on current section under top bar
  useEffect(() => {
    const updateHeaderTheme = () => {
      const probeY = window.scrollY + 34;
      const sections = document.querySelectorAll<HTMLElement>('main section[data-theme], main footer[data-theme]');
      let matched: 'burgundy' | 'ivory' = 'burgundy';
      sections.forEach((sec) => {
        if (probeY >= sec.offsetTop) {
          const t = sec.dataset.theme;
          if (t === 'ivory' || t === 'burgundy') {
            matched = t;
          }
        }
      });
      setHeaderTheme(matched);
    };

    updateHeaderTheme();
    window.addEventListener('scroll', updateHeaderTheme, { passive: true });
    window.addEventListener('resize', updateHeaderTheme, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHeaderTheme);
      window.removeEventListener('resize', updateHeaderTheme);
    };
  }, []);

  useEffect(() => {
    audioController.configure(invitationConfig.audioFile);
    return () => audioController.stop();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleToggleSound = async () => {
    const nextMuted = soundOn;
    const playing = await audioController.setMuted(nextMuted);
    setSoundOn(playing);
  };

  const handleShare = async () => {
    const couple = `${invitationConfig.names.groom} ${invitationConfig.names.connector} ${invitationConfig.names.bride}`;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${couple} — Wedding Invitation`,
          text: invitationConfig.shareText,
          url,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Invitation link copied');
    } catch {
      showToast('Copy the page URL to share');
    }
  };

  const scrollToSection = (id: string) => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const handleTapToOpen = () => {
    scrollToSection('envelope');
    setEnvelopeTrigger((n) => n + 1);
  };

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      {/* Transparent Overlay Header (S | A monogram left, thin 3-line menu right) */}
      <header className={`site-header site-header--${headerTheme}`}>
        <a
          href="#cover"
          className="site-monogram"
          aria-label="Back to cover"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('cover');
          }}
        >
          <span>S</span>
          <span className="site-monogram-bar" aria-hidden="true" />
          <span>A</span>
        </a>

        <button
          type="button"
          className="site-menu-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="Open invitation menu"
          aria-expanded={menuOpen}
          aria-controls="site-drawer-nav"
        >
          <span className="site-menu-line" aria-hidden="true" />
          <span className="site-menu-line" aria-hidden="true" />
          <span className="site-menu-line" aria-hidden="true" />
        </button>
      </header>

      {/* Continuous Native Vertical Stationery Flow (zero pagination / snapping / dots) */}
      <main className="invitation-main">
        <CoverSection onTapToOpen={handleTapToOpen} />
        <EnvelopeSection
          triggerSignal={envelopeTrigger}
          onAutoAdvance={() => scrollToSection('bismillah')}
        />
        <BismillahSection />
        <HeroSection />
        <Suspense fallback={null}>
          <DateScratchSection />
          <TimelineSection />
          <CountdownSection />
          <LocationFooterSection />
          <DuaSection />
          <ThankYouSection />
        </Suspense>
      </main>

      {/* Minimal Stationery Drawer Overlay (opened via 3-line menu) */}
      {menuOpen && (
        <div
          className="site-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Invitation navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="site-drawer" id="site-drawer-nav">
            <div>
              <div className="site-drawer-top">
                <span className="site-drawer-brand">
                  <span>S</span>
                  <span className="site-monogram-bar" aria-hidden="true" />
                  <span>A</span>
                </span>
                <button
                  type="button"
                  className="site-drawer-close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  &times;
                </button>
              </div>

              <nav className="site-drawer-nav" aria-label="Invitation sections">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="site-drawer-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="site-drawer-utilities">
              <button type="button" className="site-drawer-util-btn" onClick={handleToggleSound}>
                {soundOn ? 'Mute Ambient Audio' : 'Play Ambient Audio'}
              </button>
              <button type="button" className="site-drawer-util-btn" onClick={handleShare}>
                Share Invitation
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="hud-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
