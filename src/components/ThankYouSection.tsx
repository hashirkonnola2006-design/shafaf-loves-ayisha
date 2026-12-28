import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalSprig } from './BotanicalSprig';
import './ThankYouSection.css';

gsap.registerPlugin(ScrollTrigger);

export function ThankYouSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.thankyou-reveal',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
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
      id="thank-you"
      data-theme="burgundy"
      className="thankyou-section velvet-surface"
      aria-labelledby="thankyou-heading"
    >
      {/* Draped burgundy velvet folds concentrated along the bottom half */}
      <div className="velvet-fold-layer thankyou-fold-layer" aria-hidden="true" />

      <div className="thankyou-content">
        <div className="monogram-lockup thankyou-monogram thankyou-reveal" aria-label="S and A">
          <span>S</span>
          <span className="monogram-pipe" aria-hidden="true" />
          <span>A</span>
        </div>

        <h2 id="thankyou-heading" className="thankyou-heading thankyou-reveal">
          Thank You
        </h2>

        <p className="thankyou-message thankyou-reveal">
          For being a part of
          <br />
          our special day.
        </p>

        <BotanicalSprig className="thankyou-sprig thankyou-reveal" />
      </div>
    </section>
  );
}
