import React from 'react';
import { INVITATION_CONFIG } from '../../config';

/**
 * Top bar present on screens: optional monogram top-left (hidden on Cover),
 * and a refined editorial menu button top-right.
 */
export function HeaderBar({
  isDark = false,
  rightDark,
  hideLogo = false,
  onOpenMenu,
}) {
  const leftIsDark = isDark;
  const rightIsDark = rightDark !== undefined ? rightDark : isDark;

  const textColor = leftIsDark ? 'text-[#F3E9E0]' : 'text-[#5A1220]';
  const lineColor = rightIsDark ? 'bg-[#F3E9E0]' : 'bg-[#5A1220]';
  const btnSurface = rightIsDark
    ? 'bg-[#F3E9E0]/[0.07] border-[#F3E9E0]/25 hover:bg-[#F3E9E0]/15 hover:border-[#C9A97E]/50 shadow-[0_4px_14px_rgba(12,2,5,0.28)]'
    : 'bg-[#FAF4EF]/60 border-[#5A1220]/18 hover:bg-[#FAF4EF]/85 hover:border-[#5A1220]/35 shadow-[0_4px_12px_rgba(63,11,22,0.08)]';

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
        className={`pointer-events-auto w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-300 active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A97E] ${btnSurface}`}
      >
        <span className="flex flex-col items-end gap-[3.5px] w-[15px]">
          <span
            className={`block h-[1px] w-full rounded-full transition-colors duration-300 ${lineColor}`}
          />
          <span
            className={`block h-[1px] w-[10px] rounded-full transition-colors duration-300 ${lineColor}`}
          />
          <span
            className={`block h-[1px] w-[13px] rounded-full transition-colors duration-300 ${lineColor}`}
          />
        </span>
      </button>
    </header>
  );
}
