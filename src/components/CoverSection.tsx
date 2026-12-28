import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { audioController } from '../utils/audio';
import './CoverSection.css';

gsap.registerPlugin(ScrollTrigger);

interface CoverSectionProps {
  onTapToOpen: () => void;
}

export function CoverSection({ onTapToOpen }: CoverSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const floraRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !floraRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(floraRef.current, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleOpenClick = () => {
    audioController.unlock();
    onTapToOpen();
  };

  return (
    <section
      ref={sectionRef}
      id="cover"
      data-theme="burgundy"
      className="cover-section velvet-surface"
      aria-label="Wedding invitation cover"
    >
      {/* Soft velvet folds concentrated along lower half */}
      <div className="velvet-fold-layer" aria-hidden="true" />

      {/* Photographic white baby's breath cascading from upper-left */}
      <img
        ref={floraRef}
        src="/assets/cover-babys-breath.webp"
        alt=""
        aria-hidden="true"
        width={346}
        height={640}
        fetchPriority="high"
        className="cover-babys-breath"
      />

      <div className="cover-center">
        <div className="monogram-lockup cover-reveal" aria-label="S and A">
          <span>S</span>
          <span className="monogram-pipe" aria-hidden="true" />
          <span>A</span>
        </div>

        <p className="cover-subtitle cover-reveal">WEDDING INVITATION</p>

        <span className="cover-divider cover-reveal" aria-hidden="true" />
      </div>

      <button
        type="button"
        className="cover-tap-btn"
        onClick={handleOpenClick}
        aria-label="Tap to open envelope invitation"
      >
        <svg className="cover-chevron" width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
          <path d="M2 8.5L8 2.5L14 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="cover-tap-label">Tap to Open</span>
      </button>
    </section>
  );
}
