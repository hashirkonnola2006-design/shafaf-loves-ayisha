import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { invitationConfig } from '../config';
import { downloadCalendarICS } from '../utils/calendar';
import './DateScratchSection.css';

gsap.registerPlugin(ScrollTrigger);

export function DateScratchSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      tl.fromTo(
        '.date-reveal-head',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out', stagger: 0.12 },
        0
      )
        .fromTo(
          '.date-day-numeral',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
          0.14
        )
        .fromTo(
          '.date-hairline',
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.55, ease: 'power2.out', transformOrigin: 'center center' },
          0.22
        )
        .fromTo(
          '.date-reveal-foot',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.12 },
          0.32
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="the-date"
      data-theme="ivory"
      className="date-section ivory-surface"
      aria-labelledby="date-heading"
    >
      <div className="date-stage">
        <header className="date-header">
          <p className="date-kicker date-reveal-head">SAVE THE DATE</p>
          <h2 id="date-heading" className="date-title date-reveal-head">
            The Date
          </h2>
          <p className="date-subtitle date-reveal-head">Save the blessed date in your prayers</p>
        </header>

        <div className="date-hero-row" aria-label="Sunday, 17 January 2027">
          <div className="date-side-col">
            <span className="date-hairline" aria-hidden="true" />
            <span className="date-side-label">SUNDAY</span>
            <span className="date-hairline" aria-hidden="true" />
          </div>

          <div className="date-day-numeral">
            <span className="date-day-text">{invitationConfig.dateDisplay.day}</span>
          </div>

          <div className="date-side-col">
            <span className="date-hairline" aria-hidden="true" />
            <span className="date-side-label">JANUARY {invitationConfig.dateDisplay.year}</span>
            <span className="date-hairline" aria-hidden="true" />
          </div>
        </div>

        <p className="date-time-range date-reveal-foot">10:00 AM &ndash; 4:00 PM IST</p>

        <button
          type="button"
          className="date-calendar-btn date-reveal-foot"
          onClick={() => downloadCalendarICS(invitationConfig, 'Rose Lounge, Nooradi, Malappuram')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>Add to Calendar</span>
        </button>
      </div>
    </section>
  );
}
