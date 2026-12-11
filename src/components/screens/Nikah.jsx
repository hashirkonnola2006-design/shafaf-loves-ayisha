import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';

const NIKAH_LANDSCAPE_LQIP =
  'data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAwBgCdASooABcAPsFMoUunpCMhurZoAPAYCWUAtshQ37qFwvx9SgME+j+skBtSM/urql6lVr0o7XWAAP73DgJH/jMzFMO1FLlDpCvijxH3WNfVHswBVgWrqLFyRC4w3l9a7PIpxcAArle3p12pycdM0Z08++vJYwlylzv14ip8QNfrjYTgJXEmg3kLZoAA';

function formatNikahDateParts(isoString) {
  const date = new Date(isoString);
  const weekday = date
    .toLocaleDateString('en-US', { weekday: 'short' })
    .toUpperCase();
  const day = date.toLocaleDateString('en-US', { day: '2-digit' });
  const month = date
    .toLocaleDateString('en-US', { month: 'short' })
    .toUpperCase();
  const year = date.toLocaleDateString('en-US', { year: 'numeric' });
  return { weekday, day, month, year };
}

/**
 * Crisp calendar outline SVG with 4x2 date dots matching the reference Nikah screen.
 */
function NikahCalendarIcon({ className = 'w-[34px] h-[34px]' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="5"
        y="7.5"
        width="26"
        height="23.5"
        rx="3.2"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M11.5 4.5V9.5M24.5 4.5V9.5M5 14H31"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect x="9.5" y="17.8" width="2.5" height="2.3" rx="0.5" fill="currentColor" />
      <rect x="14.5" y="17.8" width="2.5" height="2.3" rx="0.5" fill="currentColor" />
      <rect x="19.5" y="17.8" width="2.5" height="2.3" rx="0.5" fill="currentColor" />
      <rect x="24.5" y="17.8" width="2.5" height="2.3" rx="0.5" fill="currentColor" />
      <rect x="9.5" y="22.8" width="2.5" height="2.3" rx="0.5" fill="currentColor" />
      <rect x="14.5" y="22.8" width="2.5" height="2.3" rx="0.5" fill="currentColor" />
      <rect x="19.5" y="22.8" width="2.5" height="2.3" rx="0.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Screen 6: Nikah date, venue, Google Maps pill button.
 * Mobile (<768px): vertical with masked bottom Moorish arch.
 * Tablet (768-1023px): two-column editorial spread with arched architectural frame.
 * Desktop (1024px+): full-bleed widescreen carved Moroccan gateway & sunlit cream morning sky panorama.
 */
export function Nikah() {
  const prefersReducedMotion = useReducedMotion();
  const [desktopImgLoaded, setDesktopImgLoaded] = useState(false);
  const { eventDateISO, venue, screens } = INVITATION_CONFIG;
  const { weekday, day, month, year } = formatNikahDateParts(eventDateISO);
  const singleLineVenueName = venue.name.replace(/\n+/g, ' ');

  return (
    <section className="relative w-full h-full flex flex-col md:justify-center lg:block items-center justify-start pt-[74px] md:pt-8 lg:pt-0 bg-transparent overflow-hidden select-none">
      {/* MOBILE & TABLET (<1024px) LAYOUT */}

      {/* Mobile-only Bottom White Moorish Arch Crest & Tree (soft bottom edge blend) */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 z-[5] pointer-events-none overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 58%, rgba(0,0,0,0.45) 68%, black 78%, black 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 58%, rgba(0,0,0,0.45) 68%, black 78%, black 92%, transparent 100%)',
        }}
      >
        <img
          src="/assets/arch-building-800.webp"
          decoding="async"
          alt="White Moorish arched venue facade with tree on left"
          className="w-full h-full object-cover object-bottom translate-y-[16%] scale-[1.06]"
        />
      </div>

      {/* Responsive Mobile/Tablet Container */}
      <div className="lg:hidden relative z-10 w-full max-w-[920px] md:px-10 md:grid md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center px-6 md:px-0 w-full"
        >
          <NikahCalendarIcon className="w-[34px] h-[34px] md:w-[38px] md:h-[38px] text-[#4E0E1A]" />

          <h2 className="font-serif-display italic font-medium text-[26px] md:text-[32px] text-[#4E0E1A] mt-3 leading-none">
            {screens.nikah.title}
          </h2>

          <div className="mt-4 md:mt-5 flex items-center justify-center gap-5 md:gap-6">
            <span className="font-caps text-[13.5px] md:text-[15px] tracking-[0.18em] text-[#4E0E1A] font-medium">
              {weekday}
            </span>
            <span className="w-[1px] h-11 md:h-14 bg-[#5A1220]/55" aria-hidden="true" />
            <span className="font-serif-display text-[56px] md:text-[66px] leading-none font-normal text-[#4E0E1A] -mt-1">
              {day}
            </span>
            <span className="w-[1px] h-11 md:h-14 bg-[#5A1220]/55" aria-hidden="true" />
            <div className="font-caps text-[12.5px] md:text-[14px] leading-[1.3] tracking-[0.16em] text-[#4E0E1A] font-medium text-left">
              <div>{month}</div>
              <div>{year}</div>
            </div>
          </div>

          <div className="w-28 md:w-36 h-[1px] bg-[#5A1220]/55 my-5 md:my-6" />

          <MapPin className="w-[21px] h-[21px] text-[#4E0E1A] fill-[#4E0E1A]" />

          <p className="mt-2.5 font-serif-display text-[21px] md:text-[24px] leading-[1.28] text-[#4E0E1A] font-medium whitespace-pre-line">
            {venue.name}
          </p>

          <p className="mt-0.5 font-serif-display text-[20px] md:text-[21px] leading-[1.28] text-[#4E0E1A] font-medium">
            {venue.location}
          </p>

          <a
            href={venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-5 md:mt-6 px-7 py-2 rounded-full border border-[#4E0E1A]/80 bg-[#FAF4EF]/70 text-[#4E0E1A] font-serif-display font-medium text-[15px] md:text-[16px] inline-flex items-center gap-2.5 hover:bg-[#5A1220]/10 active:scale-[0.98] transition-all"
          >
            <span>{venue.mapButtonLabel}</span>
            <ExternalLink className="w-4 h-4 stroke-[1.6]" />
          </a>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block relative h-[410px] w-full rounded-t-[220px] rounded-b-[20px] overflow-hidden shadow-[0_18px_45px_rgba(65,18,24,0.16)] border border-[#C9A97E]/35"
        >
          <img
            src="/assets/arch-building-800.webp"
            decoding="async"
            alt="White Moorish arched venue facade with tree"
            className="w-full h-full object-cover object-bottom"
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
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 7%, rgba(0,0,0,0.88) 14%, black 22%, black 72%, rgba(0,0,0,0.55) 84%, rgba(0,0,0,0.16) 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 7%, rgba(0,0,0,0.88) 14%, black 22%, black 72%, rgba(0,0,0,0.55) 84%, rgba(0,0,0,0.16) 93%, transparent 100%)',
        }}
      >
        {/* Instant 0ms blurred LQIP sky & courtyard preview */}
        <img
          src={NIKAH_LANDSCAPE_LQIP}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-right-bottom scale-105 blur-md"
        />

        {/* High-Resolution 2560x1440 Panoramic Moroccan Gateway, Courtyard Wall & Olive Branches */}
        <img
          src="/assets/nikah-arch-landscape.webp"
          decoding="async"
          fetchPriority="high"
          onLoad={() => setDesktopImgLoaded(true)}
          alt="Sunlit carved Moorish archway courtyard and leafy branches under a warm ivory sky"
          className={`absolute inset-0 w-full h-full object-cover object-right-bottom transition-opacity duration-500 ${
            desktopImgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Soft warm cream top-left radial atmosphere ensuring editorial contrast under header & text */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 28% 36%, rgba(243,233,223,0.42) 0%, rgba(243,233,223,0.12) 48%, transparent 72%)',
          }}
        />
      </div>

      {/* Left-Center Editorial Nikah Stack anchored squarely in open cream sky */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex absolute left-[32%] -translate-x-1/2 top-[clamp(108px,15dvh,165px)] z-10 flex-col items-center text-center"
      >
        <NikahCalendarIcon className="w-[42px] h-[42px] text-[#5a0f1e]" />

        <h2 className="font-serif-display italic font-medium text-[clamp(34px,2.9vw,46px)] text-[#5a0f1e] mt-3 leading-none">
          {screens.nikah.title}
        </h2>

        {/* SAT | 28 | FEB 2026 */}
        <div className="mt-5 flex items-center justify-center gap-[clamp(22px,2vw,34px)]">
          <span className="font-caps text-[clamp(14px,1.25vw,19px)] tracking-[0.22em] text-[#5a0f1e] font-medium">
            {weekday}
          </span>
          <span
            className="w-[1px] h-[clamp(56px,5.2vw,76px)] bg-[#5A1220]/55"
            aria-hidden="true"
          />
          <span className="font-serif-display text-[clamp(62px,5.4vw,88px)] leading-none font-normal text-[#5a0f1e] -mt-1.5">
            {day}
          </span>
          <span
            className="w-[1px] h-[clamp(56px,5.2vw,76px)] bg-[#5A1220]/55"
            aria-hidden="true"
          />
          <div className="font-caps text-[clamp(13px,1.15vw,18px)] leading-[1.35] tracking-[0.2em] text-[#5a0f1e] font-medium text-left">
            <div>{month}</div>
            <div>{year}</div>
          </div>
        </div>

        <div className="w-[clamp(130px,12vw,180px)] h-[1px] bg-[#5A1220]/55 my-[clamp(18px,2.2dvh,28px)]" />

        <MapPin className="w-6 h-6 text-[#5a0f1e] fill-[#5a0f1e]" />

        <p className="mt-3 font-serif-display text-[clamp(22px,2vw,34px)] leading-[1.25] text-[#5a0f1e] font-medium whitespace-nowrap">
          {singleLineVenueName}
        </p>

        <p className="mt-1 font-serif-display text-[clamp(17px,1.45vw,23px)] leading-[1.3] text-[#5a0f1e] font-medium">
          {venue.location}
        </p>

        <a
          href={venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-[clamp(18px,2.5dvh,30px)] px-8 py-2.5 rounded-full border border-[#5a0f1e]/80 bg-[#FAF4EF]/55 backdrop-blur-xs text-[#5a0f1e] font-serif-display font-medium text-[clamp(16px,1.3vw,20px)] inline-flex items-center gap-3 hover:bg-[#5a0f1e]/[0.08] active:scale-[0.98] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5a0f1e] focus-visible:outline-offset-[3px]"
        >
          <span>{venue.mapButtonLabel}</span>
          <ExternalLink className="w-[17px] h-[17px] stroke-[1.6]" />
        </a>
      </motion.div>
    </section>
  );
}
