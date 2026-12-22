import React, { useEffect, useState } from 'react';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from '../common/OliveLeafIcon';

export function Envelope({ onNext }) {
  const [phase, setPhase] = useState('sealed');
  const [run, setRun] = useState(0);
  const { couple, screens } = INVITATION_CONFIG;
  const opening = phase === 'opening' || phase === 'replaying';
  const started = phase !== 'sealed';

  const startOpening = () => {
    if (opening) return;
    if (phase === 'opened') {
      onNext?.();
      return;
    }
    // Warm the first page while the existing lightweight CSS animation plays.
    import('./Bismillah').catch(() => {});
    setRun((count) => count + 1);
    setPhase('opening');
  };

  useEffect(() => {
    if (!opening) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => {
      setPhase('opened');
      if (phase === 'opening') onNext?.();
    }, reduce ? 100 : 1950);
    return () => clearTimeout(timer);
  }, [opening, phase, onNext]);

  const label = opening ? screens.envelope.openingLabel
    : phase === 'opened' ? 'Continue to the invitation'
    : 'Tap the seal to open';

  return (
    <section className="opening-mail" aria-label="Opening wedding invitation envelope">
      <div className="opening-mail__scene" key={run} data-play={started}>
        <button type="button" className="opening-mail__envelope" onClick={startOpening} disabled={opening} aria-label={phase === 'sealed' ? 'Open the envelope' : label}>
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
        <div className="opening-mail__status" aria-live="polite">
          {opening ? (
            <>
              <p>{label}</p>
              <span className="opening-mail__progress" aria-hidden="true"><i /></span>
            </>
          ) : (
            <button type="button" className="opening-cover__cta opening-mail__cta" onClick={startOpening}>{label}</button>
          )}
        </div>
      </div>
      {phase === 'opened' && <button type="button" className="opening-mail__replay" data-replay-envelope="true" data-ready="true" onClick={() => {
        setRun((count) => count + 1);
        setPhase('replaying');
      }}>Replay Opening</button>}
    </section>
  );
}
