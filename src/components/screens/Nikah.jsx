import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';
import { CreamPaperBackdrop } from '../common/CreamPaperBackdrop';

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
 * Mobile: vertical with masked bottom Moorish arch.
 * Tablet & Desktop (md+): two-column editorial spread with arched architectural frame on the right.
 */
export function Nikah() {
  const prefersReducedMotion = useReducedMotion();
  const { eventDateISO, venue, screens } = INVITATION_CONFIG;
  const { weekday, day, month, year } = formatNikahDateParts(eventDateISO);

  return (
    <section className="relative w-full h-full flex flex-col md:justify-center items-center justify-start pt-[74px] md:pt-8 bg-cream-paper-fallback overflow-hidden select-none">
      {/* Responsive Cream Cotton Paper Background */}
      <CreamPaperBackdrop />

      {/* Mobile-only Bottom White Moorish Arch Crest & Tree */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 z-[5] pointer-events-none overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 58%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,0.95) 78%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 58%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,0.95) 78%, black 100%)',
        }}
      >
        <img
          src="/assets/arch-building-800.webp"
          decoding="async"
          alt="White Moorish arched venue facade with tree on left"
          className="w-full h-full object-cover object-bottom translate-y-[16%] scale-[1.06]"
        />
      </div>

      {/* Responsive Container: Single column on Mobile -> 2-column Spread on Tablet/Desktop */}
      <div className="relative z-10 w-full max-w-[920px] lg:max-w-[1040px] md:px-10 lg:px-12 md:grid md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10 lg:gap-14">
        {/* Details Content */}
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

          {/* SAT | 28 | FEB 2026 */}
          <div className="mt-4 md:mt-5 flex items-center justify-center gap-5 md:gap-6">
            <span className="font-caps text-[13.5px] md:text-[15px] tracking-[0.18em] text-[#4E0E1A] font-medium">
              {weekday}
            </span>
            <span
              className="w-[1px] h-11 md:h-14 bg-[#5A1220]/55"
              aria-hidden="true"
            />
            <span className="font-serif-display text-[56px] md:text-[66px] leading-none font-normal text-[#4E0E1A] -mt-1">
              {day}
            </span>
            <span
              className="w-[1px] h-11 md:h-14 bg-[#5A1220]/55"
              aria-hidden="true"
            />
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

        {/* Tablet/Desktop Arched Venue Photo Frame */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block relative h-[410px] lg:h-[clamp(420px,56vh,540px)] w-full rounded-t-[220px] rounded-b-[20px] overflow-hidden shadow-[0_18px_45px_rgba(65,18,24,0.16)] border border-[#C9A97E]/35"
        >
          <img
            src="/assets/arch-building-800.webp"
            decoding="async"
            alt="White Moorish arched venue facade with tree"
            className="w-full h-full object-cover object-bottom"
          />
        </motion.div>
      </div>

      {/* Desktop edge gypsophila accents bleeding to viewport corners */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute -bottom-8 -left-8 w-[clamp(240px,18vw,320px)] h-auto object-contain opacity-65 sepia-[0.3] pointer-events-none"
      />
    </section>
  );
}
