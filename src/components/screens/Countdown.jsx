import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { INVITATION_CONFIG } from '../../config';

// 87 days, 12 hours, 34 minutes, 56 seconds in ms for live rolling fallback when configured date is in the past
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
 * Screen 7: Live ticking Countdown directly over the sunlit cream plaster wall & glowing Moroccan lantern scene.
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
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[112px] bg-cream-paper-fallback overflow-hidden select-none">
      {/* Seamless Full-Screen Sunlit Lantern & Cream Wall Scene */}
      <img
        src="/assets/lantern-petals.webp"
        srcSet="/assets/lantern-petals-800.webp 720w, /assets/lantern-petals.webp 1080w"
        sizes="(max-width: 430px) 100vw, 430px"
        alt="Golden Moroccan lantern with lit candle and red rose petals against sunlit cream wall"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-bottom scale-[1.06] origin-bottom pointer-events-none"
      />

      {/* Warm golden candlelight aura over the lantern */}
      <div
        aria-hidden="true"
        className="absolute left-[14%] bottom-[22%] w-[160px] h-[160px] rounded-full pointer-events-none mix-blend-screen opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(255,205,115,0.7) 0%, rgba(235,165,75,0.28) 45%, transparent 72%)',
        }}
      />

      {/* Top subtle cream wash for header & typography legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[34%] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(242,232,222,0.48) 0%, rgba(242,232,222,0.18) 55%, rgba(242,232,222,0) 100%)',
        }}
      />

      {/* Countdown Heading & Clean Open Numerals */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center w-full px-6"
      >
        <h2 className="font-serif-display text-[32px] font-normal tracking-[0.02em] text-[#4E0E1A]">
          {screens.countdown.title}
        </h2>

        <div className="grid grid-cols-4 gap-3 w-full max-w-[340px] mt-10">
          {boxes.map((box) => (
            <div
              key={box.key}
              className="py-1 flex flex-col items-center justify-center"
            >
              <div className="relative h-[40px] flex items-center justify-center overflow-hidden">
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
                    className="font-serif-display font-normal text-[36px] leading-none text-[#4E0E1A] tabular-nums"
                  >
                    {box.value}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="font-serif-display text-[14px] text-[#4E0E1A]/90 mt-1.5">
                {box.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
