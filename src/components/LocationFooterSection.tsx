import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { invitationConfig } from '../config';
import { downloadCalendarICS } from '../utils/calendar';
import './LocationFooterSection.css';

gsap.registerPlugin(ScrollTrigger);

export function LocationFooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mapInteractive, setMapInteractive] = useState(false);

  const mapEmbedSrc =
    invitationConfig.mapsEmbedUrl ||
    `https://maps.google.com/maps?q=${encodeURIComponent(
      `${invitationConfig.venueName}, ${invitationConfig.venueAddress}`
    )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        {
          isDesktop: '(min-width: 900px)',
          isMobile: '(max-width: 899px)',
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          });

          tl.fromTo(
            '.venue-map-frame',
            isDesktop ? { opacity: 0, x: -20 } : { opacity: 0, y: 16 },
            { opacity: 1, x: 0, y: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform' },
            0
          ).fromTo(
            '.location-anim-item',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', stagger: 0.12, clearProps: 'transform' },
            0.14
          );
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="location"
      data-theme="ivory"
      className="location-section ivory-surface"
      aria-labelledby="location-venue-heading"
    >
      <div className="location-split-layout">
        {/* LEFT Column: Hairline Burgundy Framed Interactive Google Map */}
        <div className="venue-map-col">
          <div className="venue-map-frame">
            <div className="venue-map-inner">
              <iframe
                title={`Google Map location for ${invitationConfig.venueName}`}
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="venue-map-iframe"
              />

              {!mapInteractive && (
                <button
                  type="button"
                  className="venue-map-touch-shield"
                  onClick={() => setMapInteractive(true)}
                  aria-label="Tap to interact with map"
                >
                  <span className="venue-map-touch-hint">Pan &amp; Zoom</span>
                </button>
              )}

              {mapInteractive && (
                <button
                  type="button"
                  className="venue-map-lock-btn"
                  onClick={() => setMapInteractive(false)}
                  aria-label="Lock map scroll"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT Column: Minimal High-Contrast Burgundy Stationery Details */}
        <div className="location-details-col">
          <p className="venue-eyebrow location-anim-item">CEREMONY &amp; RECEPTION VENUE</p>

          <h2 id="location-venue-heading" className="venue-name location-anim-item">
            {invitationConfig.venueName}
          </h2>

          <p className="venue-address location-anim-item">
            <span className="venue-address-line">Near Nooradi Bridge, Nooradi, Down Hill,</span>{' '}
            <span className="venue-address-line">Malappuram, Kerala 676504</span>
          </p>

          <span className="venue-divider location-anim-item" aria-hidden="true" />

          <div className="venue-datetime location-anim-item">
            <p className="venue-date">Sunday, 17 January 2027</p>
            <p className="venue-time-range">10:00 AM &ndash; 4:00 PM IST</p>
          </div>

          <div className="venue-actions location-anim-item">
            <a
              href={invitationConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="venue-btn-primary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span>Open in Maps</span>
            </a>

            <button
              type="button"
              className="venue-btn-outline"
              onClick={() => downloadCalendarICS(invitationConfig, 'Rose Lounge, Nooradi, Malappuram')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span>Add to Calendar</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
