import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalSprig } from './BotanicalSprig';
import './DuaSection.css';

gsap.registerPlugin(ScrollTrigger);

export function DuaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dua-reveal',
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="dua"
      data-theme="ivory"
      className="dua-section ivory-surface"
      aria-labelledby="dua-heading"
    >
      <div className="dua-content">
        <h2 id="dua-heading" className="dua-heading dua-reveal">
          Dua
        </h2>

        <p className="dua-arabic dua-reveal" lang="ar" dir="rtl">
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
          <br />
          وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>

        <blockquote className="dua-translation dua-reveal">
          &ldquo;May Allah bless you both,
          <br />
          shower His blessings upon you,
          <br />
          and unite you in goodness.&rdquo;
        </blockquote>

        <span className="dua-divider dua-reveal" aria-hidden="true" />

        <BotanicalSprig className="dua-sprig dua-reveal" />
      </div>
    </section>
  );
}
