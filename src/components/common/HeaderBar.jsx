import React from 'react';
import { INVITATION_CONFIG } from '../../config';

/**
 * Top bar present on screens: optional monogram top-left (hidden on Cover),
 * and a clean minimalist 3-line hamburger menu button top-right.
 */
export function HeaderBar({
  isDark = false,
  rightDark,
  hideLogo = false,
  onOpenMenu,
}) {
  const leftIsDark = isDark;
  const rightIsDark = rightDark !== undefined ? rightDark : isDark;

  const textColor = leftIsDark ? 'text-[#F3E9E0]' : 'text-[#4E0E1A]';
  const lineColor = rightIsDark ? 'bg-[#F3E9E0]/90' : 'bg-[#4E0E1A]/85';

  return (
    <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 safe-top pt-5 pointer-events-none">
      {hideLogo ? (
        <span aria-hidden="true" />
      ) : (
        <div
          className={`font-serif-display text-[15px] font-normal tracking-[0.14em] select-none transition-colors duration-300 ${textColor}`}
          aria-label="Couple monogram"
        >
          {INVITATION_CONFIG.couple.monogram}
        </div>
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenMenu();
        }}
        aria-label="Open navigation menu"
        className="pointer-events-auto p-2 -mr-2 rounded-full transition-opacity hover:opacity-70 active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A97E]"
      >
        <span className="flex flex-col gap-[5px] w-[22px]">
          <span
            className={`block h-[1.25px] w-full rounded-full transition-colors duration-300 ${lineColor}`}
          />
          <span
            className={`block h-[1.25px] w-full rounded-full transition-colors duration-300 ${lineColor}`}
          />
          <span
            className={`block h-[1.25px] w-full rounded-full transition-colors duration-300 ${lineColor}`}
          />
        </span>
      </button>
    </header>
  );
}
