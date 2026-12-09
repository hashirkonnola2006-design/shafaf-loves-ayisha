import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';
import { CreamPaperBackdrop } from '../common/CreamPaperBackdrop';

const DEMO_DURATION_MS =
  ((87 * 24 + 12) * 60 * 60 + 34 * 60 + 56) * 1000;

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
 * Mobile: open numerals over sunlit lantern wall.
 * Tablet & Desktop (md+): balanced two-column spread with frosted glass counter tiles & arched lantern scene.
 */
export function Countdown() {
  const prefersReducedMotion = useReducedMotion();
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
    <section className="relative w-full h-full flex flex-col md:justify-center items-center justify-start pt-[112px] md:pt-8 bg-cream-paper-fallback overflow-hidden select-none">
      {/* Desktop/Tablet Responsive Cream Paper Base */}
      <div className="hidden md:block absolute inset-0 pointer-events-none">
        <CreamPaperBackdrop />
      </div>

      {/* Mobile Full-Screen Sunlit Lantern & Cream Wall Scene */}
      <img
        src="/assets/lantern-petals-800.webp"
        decoding="async"
        alt="Golden Moroccan lantern with lit candle and red rose petals against sunlit cream wall"
        className="md:hidden absolute inset-0 w-full h-full object-cover object-bottom scale-[1.06] origin-bottom pointer-events-none"
      />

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

      {/* Responsive Content Container */}
      <div className="relative z-10 w-full max-w-[920px] lg:max-w-[1060px] md:px-10 lg:px-12 md:grid md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10 lg:gap-14">
        {/* Countdown Heading & Numerals */}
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

          <div className="grid grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 w-full max-w-[340px] md:max-w-[360px] lg:max-w-[440px] mt-10 md:mt-8">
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

        {/* Tablet/Desktop Arched Moroccan Lantern & Petals Frame */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block relative h-[420px] lg:h-[clamp(420px,56vh,540px)] w-full rounded-t-[220px] rounded-b-[20px] overflow-hidden shadow-[0_18px_45px_rgba(65,18,24,0.16)] border border-[#C9A97E]/35"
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
    </section>
  );
}
