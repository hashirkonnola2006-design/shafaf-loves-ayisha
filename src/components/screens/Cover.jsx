import React from 'react';
import { ChevronUp } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';

export function Cover({ onNext }) {
  const { couple, screens } = INVITATION_CONFIG;
  return (
    <button type="button" onClick={onNext} className="opening-cover" aria-label="Wedding invitation cover. Tap to Open.">
      <picture>
        <source media="(max-width: 650px)" srcSet="/assets/opening-sprig-mobile.webp" />
        <img src="/assets/gypsophila-sprig-velvet.webp" decoding="async" alt="" className="opening-cover__sprig" />
      </picture>
      <span className="opening-cover__title">
        <span className="opening-monogram" aria-hidden="true">
          <span>{couple.groomInitial}</span><i /><span>{couple.brideInitial}</span>
        </span>
        <span className="opening-cover__subtitle">{screens.cover.subtitle}</span>
        <span className="opening-cover__rule" aria-hidden="true" />
      </span>
      <span className="opening-cover__prompt">
        <span className="opening-cover__cta"><ChevronUp size={17} strokeWidth={1.5} aria-hidden="true" /> {screens.cover.tapPrompt}</span>
        <span className="opening-cover__swipe-hint">or swipe up</span>
      </span>
    </button>
  );
}
