import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { invitationConfig } from '../config';
import './TimelineSection.css';

gsap.registerPlugin(ScrollTrigger);

function FourPointDiamond({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2 Q13.5 10.5 22 12 Q13.5 13.5 12 22 Q10.5 13.5 2 12 Q10.5 10.5 12 2 Z" />
    </svg>
  );
}

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);
          const rows = gsap.utils.toArray<HTMLElement>('.timeline-row');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          });

          tl.fromTo(
            '.timeline-anim-header',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', stagger: 0.1 },
            0
          ).fromTo(
            lineFillRef.current,
            { scaleY: 0 },
            { scaleY: 1, duration: 1.05, ease: 'power1.inOut', transformOrigin: 'top center' },
            0.12
          );

          rows.forEach((row, idx) => {
            const at = 0.2 + idx * 0.12;
            const star = row.querySelector('.timeline-star');
            const nameCell = row.querySelector('.timeline-cell--name');
            const timeCell = row.querySelector('.timeline-cell--time');
            const isLeftOdd = row.classList.contains('timeline-row--left');

            if (star) {
              tl.fromTo(
                star,
                { opacity: 0, scale: 0.7 },
                { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' },
                at
              );
            }

            if (isDesktop) {
              if (nameCell) {
                tl.fromTo(
                  nameCell,
                  { opacity: 0, x: isLeftOdd ? -18 : 18 },
                  { opacity: 1, x: 0, duration: 0.48, ease: 'power2.out' },
                  at
                );
              }
              if (timeCell) {
                tl.fromTo(
                  timeCell,
                  { opacity: 0, x: isLeftOdd ? 18 : -18 },
                  { opacity: 1, x: 0, duration: 0.48, ease: 'power2.out' },
                  at
                );
              }
            } else {
              tl.fromTo(
                [timeCell, nameCell].filter(Boolean),
                { opacity: 0, y: 14 },
                { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
                at
              );
            }
          });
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
      id="event-details"
      data-theme="burgundy"
      className="timeline-section velvet-surface"
      aria-labelledby="timeline-heading"
    >
      <div className="timeline-stage">
        <header className="timeline-header">
          <p className="timeline-kicker timeline-anim-header">ORDER OF THE DAY</p>
          <h2 id="timeline-heading" className="timeline-heading timeline-anim-header">
            Event Details
          </h2>
          <div className="timeline-divider timeline-anim-header" aria-hidden="true">
            <span className="timeline-divider-line" />
            <FourPointDiamond className="timeline-divider-diamond" />
            <span className="timeline-divider-line" />
          </div>
        </header>

        <div className="timeline-list">
          <div className="timeline-track" aria-hidden="true">
            <div ref={lineFillRef} className="timeline-track-fill" />
          </div>

          {invitationConfig.timeline.map((item, idx) => {
            const side = idx % 2 === 0 ? 'left' : 'right';

            return (
              <article key={`${item.time}-${item.title}`} className={`timeline-row timeline-row--${side}`}>
                <div className="timeline-cell timeline-cell--name">
                  <h3 className="timeline-title">{item.title}</h3>
                </div>

                <div className="timeline-star" aria-hidden="true">
                  <FourPointDiamond className="timeline-star-svg" />
                </div>

                <div className="timeline-cell timeline-cell--time">
                  <time className="timeline-time">{item.time}</time>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
