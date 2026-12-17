import React, { useEffect, useRef, useState } from 'react';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';

export function Envelope({ onNext, autoAdvanceToken = 0 }) {
  const sectionRef = useRef(null);
  const timerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [replay, setReplay] = useState(0);
  const { couple, screens } = INVITATION_CONFIG;
  const started = inView || autoAdvanceToken > 0 || replay > 0;

  useEffect(() => {
    if (!sectionRef.current || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold: 0.65 });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoAdvanceToken) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timerRef.current = setTimeout(() => {
      const box = sectionRef.current?.getBoundingClientRect();
      if (box && Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0) >= box.height * 0.45) onNext?.();
    }, reduced ? 400 : 2290);
    return () => clearTimeout(timerRef.current);
  }, [autoAdvanceToken, onNext]);

  return (
    <section className="opening-mail" ref={sectionRef} aria-label="Opening wedding invitation envelope">
      <div className="opening-mail__scene" key={`${autoAdvanceToken}:${replay}`} data-play={started}>
        <button type="button" className="opening-mail__envelope" onClick={onNext} aria-label="Continue to the invitation">
          <span className="mail-back" aria-hidden="true" />
          <span className="mail-flap mail-flap--inside" aria-hidden="true" />
          <span className="mail-card-slot" aria-hidden="true">
            <span className="mail-card">
              <span className="opening-monogram">
                <span>{couple.groomInitial}</span><i /><span>{couple.brideInitial}</span>
              </span>
              <OliveLeafIcon className="mail-card__sprig" />
            </span>
          </span>
          <span className="mail-pocket" aria-hidden="true">
            <span className="mail-fold mail-fold--left" />
            <span className="mail-fold mail-fold--right" />
            <span className="mail-fold mail-fold--bottom" />
            <svg className="mail-fold-edges" viewBox="0 0 300 197" preserveAspectRatio="none">
              <path d="M0 1 Q32 14 150 115 Q268 14 300 1 M1 196 L134 112 M299 196 L166 112" />
            </svg>
          </span>
          <span className="mail-flap mail-flap--closed" aria-hidden="true" />
          <img src="/assets/wax-seal.svg" alt="" className="mail-seal" />
        </button>
        <div className="opening-mail__status">
          <p>{screens.envelope.openingLabel}</p>
          <span className="opening-mail__progress" aria-hidden="true"><i /></span>
        </div>
      </div>
      <button type="button" className="opening-mail__replay" data-replay-envelope="true" data-ready={started} onClick={() => {
        clearTimeout(timerRef.current);
        setReplay((count) => count + 1);
      }}>Replay Opening</button>
    </section>
  );
}
