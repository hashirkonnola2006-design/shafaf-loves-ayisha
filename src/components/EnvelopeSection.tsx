import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalSprig } from './BotanicalSprig';
import { audioController } from '../utils/audio';
import './EnvelopeSection.css';

gsap.registerPlugin(ScrollTrigger);

interface EnvelopeSectionProps {
  triggerSignal: number;
  onAutoAdvance: () => void;
}

export function EnvelopeSection({ triggerSignal, onAutoAdvance }: EnvelopeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [statusLabel, setStatusLabel] = useState('Opening...');
  const hasAutoAdvancedRef = useRef(false);
  const manualAdvanceRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const playOpenAnimation = (shouldAutoAdvance: boolean) => {
    if (shouldAutoAdvance) {
      manualAdvanceRef.current = true;
    }

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gsap.set(flapRef.current, { rotateX: 165 });
      gsap.set(cardRef.current, { yPercent: -28, opacity: 1 });
      gsap.set(progressRef.current, { scaleX: 1 });
      setStatusLabel('Opened');
      if (manualAdvanceRef.current && !hasAutoAdvancedRef.current) {
        hasAutoAdvancedRef.current = true;
        window.setTimeout(onAutoAdvance, 350);
      }
      return;
    }

    tlRef.current?.kill();
    setStatusLabel('Opening...');

    const tl = gsap.timeline({
      onComplete: () => {
        if (manualAdvanceRef.current && !hasAutoAdvancedRef.current) {
          hasAutoAdvancedRef.current = true;
          onAutoAdvance();
        }
      },
    });
    tlRef.current = tl;

    tl.fromTo(
      flapRef.current,
      { rotateX: 0 },
      { rotateX: 165, duration: 0.95, ease: 'power2.inOut' },
      0
    )
      .fromTo(
        cardRef.current,
        { yPercent: 18, opacity: 0.95 },
        { yPercent: -26, opacity: 1, duration: 1.1, ease: 'power3.out' },
        0.38
      )
      .fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.65, ease: 'power1.inOut', transformOrigin: 'left center' },
        0.05
      );
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 62%',
        once: true,
        onEnter: () => {
          playOpenAnimation(false);
        },
      });

      if (!prefersReduced) {
        gsap.fromTo(
          '.envelope-reveal',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      tlRef.current?.kill();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-trigger opening sequence and auto-advance when Cover "Tap to Open" is clicked
  useEffect(() => {
    if (triggerSignal === 0) return;
    hasAutoAdvancedRef.current = false;
    playOpenAnimation(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerSignal]);

  const handleEnvelopeClick = () => {
    audioController.unlock();
    hasAutoAdvancedRef.current = false;
    playOpenAnimation(true);
  };

  return (
    <section
      ref={sectionRef}
      id="envelope"
      data-theme="burgundy"
      className="envelope-section velvet-surface"
      aria-label="Opening wedding envelope"
    >
      <div className="envelope-stage envelope-reveal">
        <button
          type="button"
          className="envelope-assembly"
          onClick={handleEnvelopeClick}
          aria-label="Open wedding envelope and view invitation"
        >
          {/* Back interior wall of ivory paper envelope */}
          <div className="envelope-back" aria-hidden="true" />

          {/* Extracted Ivory Stationery Card sliding up out of pocket */}
          <div ref={cardRef} className="envelope-card" aria-hidden="true">
            <div className="monogram-lockup envelope-card-monogram">
              <span>S</span>
              <span className="monogram-pipe" />
              <span>A</span>
            </div>
            <BotanicalSprig className="envelope-card-sprig" />
          </div>

          {/* Realistic Folded Ivory Envelope Pocket Front */}
          <div className="envelope-pocket" aria-hidden="true">
            <div className="envelope-pocket-left" />
            <div className="envelope-pocket-right" />
            <div className="envelope-pocket-bottom" />
          </div>

          {/* Top Hinged 3D Flap */}
          <div className="envelope-flap-perspective" aria-hidden="true">
            <div ref={flapRef} className="envelope-flap">
              <div className="envelope-flap-face" />
            </div>
          </div>

          {/* Photographic Burgundy Wax Seal resting at flap vertex */}
          <img
            src="/assets/wax-seal-burgundy.webp"
            alt="Burgundy wax seal with botanical leaf imprint"
            width={499}
            height={512}
            loading="lazy"
            className="envelope-wax-seal"
          />
        </button>

        {/* Minimal Opening... label & progress line matching Reference 2 */}
        <div className="envelope-progress-wrap">
          <p className="envelope-opening-text">{statusLabel}</p>
          <div className="envelope-progress-track" aria-hidden="true">
            <div ref={progressRef} className="envelope-progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
