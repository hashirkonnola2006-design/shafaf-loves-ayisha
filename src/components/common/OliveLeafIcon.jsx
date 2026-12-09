import React from 'react';

/**
 * Refined etched olive-branch sprig matching the engraved motif on the Envelope card, Dua, and Thank You screens.
 */
export function OliveLeafIcon({ className = 'w-12 h-7', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 72 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main graceful stem */}
      <path
        d="M9 32C22 27 40 18 61 6"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Upper leaves */}
      <path
        d="M21 26.5C17 20 19.5 14 25 16C27 19 25 24 21 26.5Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M33 20.5C29.5 14 32 8 37.5 10C39.2 13 37 18 33 20.5Z"
        fill={color}
        fillOpacity="0.26"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M45.5 14C42.5 8 45 2.8 49.8 4.6C51.2 7.4 49 11.8 45.5 14Z"
        fill={color}
        fillOpacity="0.24"
        stroke={color}
        strokeWidth="1.05"
      />
      {/* Lower leaves */}
      <path
        d="M25.5 24.5C31.5 27.5 37.5 25 35.5 19.8C32.2 18 28 20.8 25.5 24.5Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M38 18.2C44 21 49.5 18.8 47.8 13.8C44.5 12 40.5 14.5 38 18.2Z"
        fill={color}
        fillOpacity="0.25"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M50 11.8C55.2 14 59.8 12 58.2 7.5C55.5 6 52 8.4 50 11.8Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.05"
      />
      {/* Terminal bud */}
      <path
        d="M60 6.4C62.5 3 66.2 2.5 67.6 4.8C66.5 7.6 62.8 8.4 60 6.4Z"
        fill={color}
        fillOpacity="0.28"
        stroke={color}
        strokeWidth="1.05"
      />
      {/* Tiny olives / buds */}
      <circle cx="35" cy="19.5" r="1.4" fill={color} fillOpacity="0.65" />
      <circle cx="48" cy="13" r="1.3" fill={color} fillOpacity="0.65" />
    </svg>
  );
}
