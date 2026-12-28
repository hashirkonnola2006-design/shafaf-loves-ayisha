import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './BismillahSection.css';

gsap.registerPlugin(ScrollTrigger);

export function BismillahSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftFloraRef = useRef<HTMLImageElement>(null);
  const rightFloraRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bismillah-reveal',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      if (leftFloraRef.current && rightFloraRef.current) {
        gsap.to([leftFloraRef.current, rightFloraRef.current], {
          yPercent: -5,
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
      id="bismillah"
      data-theme="ivory"
      className="bismillah-section ivory-surface"
      aria-label="Bismillah blessing"
    >
      <div className="bismillah-content">
        <p className="bismillah-arabic bismillah-reveal" lang="ar" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        <p className="bismillah-translation bismillah-reveal">
          In the name of
          <br />
          Allah, the Most Gracious,
          <br />
          the Most Merciful.
        </p>

        <span className="bismillah-divider bismillah-reveal" aria-hidden="true" />
      </div>

      {/* Softly blurred baby's breath emerging from both bottom corners */}
      <img
        ref={leftFloraRef}
        src="/assets/bismillah-babys-breath.webp"
        alt=""
        aria-hidden="true"
        width={680}
        height={680}
        loading="lazy"
        className="bismillah-flora bismillah-flora--left"
      />
      <img
        ref={rightFloraRef}
        src="/assets/bismillah-babys-breath.webp"
        alt=""
        aria-hidden="true"
        width={680}
        height={680}
        loading="lazy"
        className="bismillah-flora bismillah-flora--right"
      />
    </section>
  );
}
