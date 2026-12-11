import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';

const DEMO_DURATION_MS =
  ((87 * 24 + 12) * 60 * 60 + 34 * 60 + 56) * 1000;

const COUNTDOWN_LANDSCAPE_LQIP =
  'data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAACQBQCdASooABcAPtFipk0oJiOiKqoBABoJZwCzgB8mOAVzWn4D8G2FetDlaA7DweBaqx9DYAD+7vlIXjh8bh6ZoSo2hyv7+B+sR/ZPWdnHvstrBUDs85jX95idJ05VruAorxBFKqS0oGiDa6+Us1UHWC7Jpo9PRBHN1TEqC8AAAA==';

function resolveTargetTimestamp(isoString, demoWhenPast) {
  const configured = new Date(isoString).getTime();
  if (!Number.isNaN(configured) && configured > Date.now()) {
    return configured;
  }
  if (demoWhenPast) {
    return Date.now() + DEMO_DURATION_MS;
  }
  return configured;
}

function getRemainingTime(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

/**
 * Screen 7: Live ticking Countdown.
 * Mobile (<768px): open numerals over sunlit lantern wall.
 * Tablet (768-1023px): balanced two-column spread with glass cards & arched lantern scene.
 * Desktop (1024px+): full-bleed widescreen sunlit plaster wall, continuous travertine stone ledge,
 * Moroccan filigree lantern, scattered crimson rose petals, and open Cormorant Garamond digits.
 */
export function Countdown() {
  const prefersReducedMotion = useReducedMotion();
  const [desktopImgLoaded, setDesktopImgLoaded] = useState(false);
  const { eventDateISO, countdownDemoWhenPast, screens } = INVITATION_CONFIG;

  const targetMs = useMemo(
    () => resolveTargetTimestamp(eventDateISO, countdownDemoWhenPast),
    [eventDateISO, countdownDemoWhenPast]
  );

  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(targetMs));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getRemainingTime(targetMs));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  const boxes = [
    { key: 'days', value: timeLeft.days, label: screens.countdown.labels.days },
    { key: 'hours', value: timeLeft.hours, label: screens.countdown.labels.hours },
    {
      key: 'minutes',
      value: timeLeft.minutes,
      label: screens.countdown.labels.minutes,
    },
    {
      key: 'seconds',
      value: timeLeft.seconds,
      label: screens.countdown.labels.seconds,
    },
  ];

  return (
    <section className="relative w-full h-full flex flex-col md:justify-center lg:block items-center justify-start pt-[112px] md:pt-8 lg:pt-0 bg-transparent overflow-hidden select-none">
      {/* Mobile Sunlit Lantern & Cream Wall Scene feathered softly top/bottom */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 pointer-events-none overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.72) 12%, black 22%, black 85%, rgba(0,0,0,0.68) 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.72) 12%, black 22%, black 85%, rgba(0,0,0,0.68) 93%, transparent 100%)',
        }}
      >
        <img
          src="/assets/lantern-petals-800.webp"
          decoding="async"
          alt="Golden Moroccan lantern with lit candle and red rose petals against sunlit cream wall"
          className="w-full h-full object-cover object-bottom scale-[1.06] origin-bottom pointer-events-none"
        />
      </div>

      {/* Mobile warm golden candlelight aura */}
      <div
        aria-hidden="true"
        className="md:hidden absolute left-[14%] bottom-[22%] w-[160px] h-[160px] rounded-full pointer-events-none mix-blend-screen opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(255,205,115,0.7) 0%, rgba(235,165,75,0.28) 45%, transparent 72%)',
        }}
      />

      {/* Mobile top subtle cream wash */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-x-0 top-0 h-[34%] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(242,232,222,0.48) 0%, rgba(242,232,222,0.18) 55%, rgba(242,232,222,0) 100%)',
        }}
      />

      {/* Responsive Mobile/Tablet Content Container */}
      <div className="lg:hidden relative z-10 w-full max-w-[920px] md:px-10 md:grid md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center w-full px-6 md:px-0"
        >
          <h2 className="font-serif-display text-[32px] md:text-[38px] font-normal tracking-[0.02em] text-[#4E0E1A]">
            {screens.countdown.title}
          </h2>

          <p className="hidden md:block mt-2 font-serif-display italic text-[18px] text-[#8A6F6A]">
            Until we gather in joy and barakah, inshaAllah
          </p>

          <div className="grid grid-cols-4 md:grid-cols-2 gap-3 md:gap-4 w-full max-w-[340px] md:max-w-[360px] mt-10 md:mt-8">
            {boxes.map((box) => (
              <div
                key={box.key}
                className="py-1 md:py-5 md:px-2 md:glass-card flex flex-col items-center justify-center"
              >
                <div className="relative h-[40px] md:h-[46px] flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={box.value}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: -5 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 5 }
                      }
                      transition={{ duration: 0.14, ease: 'easeOut' }}
                      className="font-serif-display font-normal text-[36px] md:text-[40px] leading-none text-[#4E0E1A] tabular-nums"
                    >
                      {box.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="font-serif-display text-[14px] md:text-[14.5px] text-[#4E0E1A]/90 md:text-[#8A6F6A] mt-1.5">
                  {box.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block relative h-[420px] w-full rounded-t-[220px] rounded-b-[20px] overflow-hidden shadow-[0_18px_45px_rgba(65,18,24,0.16)] border border-[#C9A97E]/35"
        >
          <img
            src="/assets/lantern-petals-800.webp"
            decoding="async"
            alt="Golden Moroccan lantern with lit candle and red rose petals"
            className="w-full h-full object-cover object-bottom"
          />
          <div
            aria-hidden="true"
            className="absolute left-[14%] bottom-[22%] w-[180px] h-[180px] rounded-full pointer-events-none mix-blend-screen opacity-55"
            style={{
              background:
                'radial-gradient(circle, rgba(255,205,115,0.7) 0%, rgba(235,165,75,0.28) 45%, transparent 72%)',
            }}
          />
        </motion.div>
      </div>

      {/* ======================================================================= */}
      {/* DESKTOP (1024px+) FULL-BLEED PANORAMA — Feathered into Continuous Paper */}
      {/* ======================================================================= */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 7%, rgba(0,0,0,0.88) 14%, black 22%, black 74%, rgba(0,0,0,0.52) 85%, rgba(0,0,0,0.14) 94%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 7%, rgba(0,0,0,0.88) 14%, black 22%, black 74%, rgba(0,0,0,0.52) 85%, rgba(0,0,0,0.14) 94%, transparent 100%)',
        }}
      >
        {/* Instant 0ms LQIP preview */}
        <img
          src={COUNTDOWN_LANDSCAPE_LQIP}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-right-bottom scale-105 blur-md"
        />

        {/* High-Res 2560x1440 Sunlit Travertine Ledge, Moroccan Lantern & Crimson Petals */}
        <img
          src="/assets/countdown-lantern-landscape.webp"
          decoding="async"
          fetchPriority="high"
          onLoad={() => setDesktopImgLoaded(true)}
          alt="Golden Moroccan lantern with lit candle and crimson rose petals on a sunlit stone ledge"
          className={`absolute inset-0 w-full h-full object-cover object-right-bottom transition-opacity duration-500 ${
            desktopImgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle warm sunlight wash over left-center plastered wall behind countdown typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 32% 45%, rgba(244,234,224,0.34) 0%, rgba(244,234,224,0.08) 48%, transparent 72%)',
          }}
        />
      </div>

      {/* Left-Center Open Countdown Stack sitting cleanly over sunlit cream wall */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex absolute left-[33%] -translate-x-1/2 top-[clamp(165px,30dvh,315px)] z-10 flex-col items-center text-center"
      >
        <h2 className="font-serif-display font-medium text-[clamp(42px,3.6vw,60px)] tracking-[0.01em] text-[#5a0f1e] leading-none whitespace-nowrap">
          {screens.countdown.title}
        </h2>

        <p className="mt-3 font-serif-display italic text-[clamp(18px,1.5vw,25px)] text-[#5a0f1e]/85 whitespace-nowrap">
          Until we gather in joy and barakah, inshaAllah
        </p>

        {/* Four Open Ticking Cormorant Garamond Units */}
        <div className="grid grid-cols-4 gap-[clamp(28px,3.2vw,54px)] mt-[clamp(26px,4.5dvh,48px)]">
          {boxes.map((box) => (
            <div key={box.key} className="flex flex-col items-center justify-center">
              <div className="relative h-[clamp(52px,4.6vw,76px)] flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={box.value}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 5 }
                    }
                    transition={{ duration: 0.14, ease: 'easeOut' }}
                    className="font-serif-display font-normal text-[clamp(48px,4.2vw,72px)] leading-none text-[#5a0f1e] tabular-nums"
                  >
                    {box.value}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="font-serif-display text-[clamp(15px,1.2vw,19px)] text-[#5a0f1e]/90 tracking-[0.02em] mt-2">
                {box.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
