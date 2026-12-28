import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { invitationConfig } from '../config';
import { BotanicalSprig } from './BotanicalSprig';
import './CountdownSection.css';

gsap.registerPlugin(ScrollTrigger);

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function computeRemaining(isoDate: string): TimeRemaining {
  const target = new Date(isoDate).getTime();
  const now = Date.now();
  if (Number.isNaN(target) || now >= target) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  const diff = Math.floor((target - now) / 1000);
  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;
  return { days, hours, minutes, seconds, passed: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function CountdownSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [remaining, setRemaining] = useState<TimeRemaining>(() => computeRemaining(invitationConfig.eventDateISO));

  useEffect(() => {
    setRemaining(computeRemaining(invitationConfig.eventDateISO));
    const id = window.setInterval(() => {
      setRemaining(computeRemaining(invitationConfig.eventDateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.countdown-reveal',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="countdown"
      data-theme="ivory"
      className="countdown-section ivory-surface"
      aria-labelledby="countdown-heading"
    >
      <div className="countdown-content">
        <p className="countdown-kicker countdown-reveal">COUNTING THE MOMENTS</p>
        <h2 id="countdown-heading" className="countdown-heading countdown-reveal">
          Until We Gather
        </h2>
        <span className="countdown-divider countdown-reveal" aria-hidden="true" />

        {remaining.passed ? (
          <p className="countdown-passed countdown-reveal">Alhamdulillah, the celebration has begun</p>
        ) : (
          <div className="countdown-grid countdown-reveal" role="timer" aria-live="off">
            <div className="countdown-unit">
              <span className="countdown-num">{pad2(remaining.days)}</span>
              <span className="countdown-label">Days</span>
            </div>

            <span className="countdown-colon" aria-hidden="true">
              :
            </span>

            <div className="countdown-unit">
              <span className="countdown-num">{pad2(remaining.hours)}</span>
              <span className="countdown-label">Hours</span>
            </div>

            <span className="countdown-colon" aria-hidden="true">
              :
            </span>

            <div className="countdown-unit">
              <span className="countdown-num">{pad2(remaining.minutes)}</span>
              <span className="countdown-label">Minutes</span>
            </div>

            <span className="countdown-colon" aria-hidden="true">
              :
            </span>

            <div className="countdown-unit">
              <span className="countdown-num">{pad2(remaining.seconds)}</span>
              <span className="countdown-label">Seconds</span>
            </div>
          </div>
        )}

        <p className="countdown-dateline countdown-reveal">{invitationConfig.dateTimeLine}</p>

        <BotanicalSprig className="countdown-sprig countdown-reveal" />
      </div>
    </section>
  );
}
