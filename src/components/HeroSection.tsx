import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { invitationConfig } from '../config';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftFloraRef = useRef<HTMLImageElement>(null);
  const hydrangeaRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.invitation-reveal',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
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

      if (leftFloraRef.current) {
        gsap.to(leftFloraRef.current, {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (hydrangeaRef.current) {
        gsap.to(hydrangeaRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      data-theme="ivory"
      className="hero-section ivory-surface"
      aria-labelledby="invitation-couple-heading"
    >
      <div className="hero-editorial-stage">
        <p className="hero-leadin invitation-reveal">
          YOU ARE WARMLY INVITED
          <br />
          TO THE WEDDING OF
        </p>

        <h1 id="invitation-couple-heading" className="hero-couple-stack invitation-reveal">
          <span className="hero-name-caps">{invitationConfig.names.groom}</span>
          <span className="hero-ampersand" aria-hidden="true">
            {invitationConfig.names.connector}
          </span>
          <span className="sr-only">and</span>
          <span className="hero-name-caps">{invitationConfig.names.bride}</span>
        </h1>

        <div className="hero-event-meta invitation-reveal">
          <p className="hero-meta-line">17 Jan 2027 &middot; 10:00 AM IST</p>
          <p className="hero-meta-line">{invitationConfig.venueName}, Malappuram</p>
        </div>
      </div>

      {/* Bottom-left: softly blurred white baby's breath */}
      <img
        ref={leftFloraRef}
        src="/assets/bismillah-babys-breath.webp"
        alt=""
        aria-hidden="true"
        width={680}
        height={680}
        loading="lazy"
        className="hero-left-flora"
      />

      {/* Bottom-right: deep burgundy hydrangea cluster & leaves */}
      <img
        ref={hydrangeaRef}
        src="/assets/invitation-hydrangea.webp"
        alt=""
        aria-hidden="true"
        width={698}
        height={551}
        loading="lazy"
        className="hero-right-hydrangea"
      />
    </section>
  );
}
