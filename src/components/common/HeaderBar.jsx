import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';

/**
 * Top bar:
 * - Mobile & Tablet (<1024px): monogram top-left + blended minimal hamburger button top-right.
 * - Desktop (1024px+): clean stationery typography header matching the editorial design —
 *   large "S | A" monogram left, editorial Cormorant Garamond links centered with sliding 2px underline,
 *   and speaker icon + "SOUND OFF" / "SOUND ON" toggle aligned 48px from right edge.
 */
export function HeaderBar({
  isDark = false,
  rightDark,
  mobileRightDark = false,
  hideLogo = false,
  isScrolled = false,
  currentScreen = 0,
  onNavigate,
  musicEnabled = false,
  onToggleMusic,
  onOpenMenu,
}) {
  const prefersReducedMotion = useReducedMotion();
  const leftIsDark = isDark;
  const rightIsDark = rightDark !== undefined ? rightDark : isDark;

  const textColor = leftIsDark ? 'text-[#F3E3D8]' : 'text-[#5a0f1e]';
  const lineColor = rightIsDark
    ? 'bg-[#F3E9E0]/90'
    : mobileRightDark
      ? 'bg-[#F3E9E0]/90 md:bg-[#5a0f1e]'
      : 'bg-[#5a0f1e]';

  const linkInactiveClasses = isDark
    ? 'font-medium text-[#F3E3D8]/80 hover:text-[#F3E3D8] focus-visible:outline-[#F3E3D8]'
    : 'font-medium text-[#5a0f1e]/80 hover:text-[#5a0f1e] focus-visible:outline-[#5a0f1e]';

  const linkActiveClasses = isDark
    ? 'font-bold text-[#F3E3D8] focus-visible:outline-[#F3E3D8]'
    : 'font-bold text-[#5a0f1e] focus-visible:outline-[#5a0f1e]';

  const underlineBg = isDark ? 'bg-[#F3E3D8]' : 'bg-[#5a0f1e]';

  const soundClasses = isDark
    ? 'text-[#F3E3D8]/90 hover:text-[#F3E3D8] focus-visible:outline-[#F3E3D8]'
    : 'text-[#5a0f1e]/90 hover:text-[#5a0f1e] focus-visible:outline-[#5a0f1e]';

  const scrolledBarClasses = isScrolled
    ? isDark
      ? 'bg-[#220307]/95 lg:bg-[#220307]/75 lg:backdrop-blur-md border-b border-[#F3E3D8]/10 shadow-[0_6px_24px_rgba(12,1,3,0.28)]'
      : 'bg-[#F3E9DF]/95 lg:bg-[#F3E9DF]/85 lg:backdrop-blur-md border-b border-[#5a0f1e]/10 shadow-[0_6px_22px_rgba(65,18,24,0.06)]'
    : 'bg-transparent border-b border-transparent';

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 safe-top pt-4 pb-3 md:px-10 md:pt-5 md:pb-4 lg:py-4 lg:px-12 pointer-events-none transition-colors duration-300 ${scrolledBarClasses}`}
    >
      {/* Left: Couple Monogram (hidden on Cover screen since center hero already features it) */}
      <div className="min-w-[84px] flex items-center">
        {hideLogo ? (
          <span aria-hidden="true" />
        ) : (
          <button
            type="button"
            onClick={() => onNavigate?.(0)}
            className={`pointer-events-auto font-serif-display text-[15px] md:text-[18px] lg:text-[clamp(34px,3vw,52px)] font-normal tracking-[0.1em] leading-none select-none transition-colors duration-300 hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] rounded-sm flex items-center gap-2 lg:gap-3 ${textColor} ${
              leftIsDark ? 'focus-visible:outline-[#F3E3D8]' : 'focus-visible:outline-[#5a0f1e]'
            }`}
            aria-label="Couple monogram — return to cover"
          >
            <span>{INVITATION_CONFIG.couple.groomInitial}</span>
            <span
              aria-hidden="true"
              className={`inline-block w-[1px] lg:w-[1.5px] h-[14px] md:h-[17px] lg:h-[0.78em] ${
                leftIsDark ? 'bg-[#F3E3D8]/85' : 'bg-[#5a0f1e]'
              }`}
            />
            <span>{INVITATION_CONFIG.couple.brideInitial}</span>
          </button>
        )}
      </div>

      {/* Center: Editorial Inline Navigation (1024px+ Desktop) */}
      <nav
        aria-label="Desktop section navigation"
        className="hidden lg:flex items-center gap-[1.5vw] xl:gap-[2.2vw] pointer-events-auto"
      >
        {INVITATION_CONFIG.menuItems.map((item) => {
          const isActive =
            item.screenIndex === 3
              ? currentScreen === 2 || currentScreen === 3
              : currentScreen === item.screenIndex;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.stopPropagation();
                onNavigate?.(item.screenIndex);
              }}
              className={`relative py-1 font-serif-display text-[16px] xl:text-[clamp(17px,1.45vw,24px)] tracking-[0.01em] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[4px] rounded-sm select-none whitespace-nowrap ${
                isActive ? linkActiveClasses : linkInactiveClasses
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <motion.span
                  layoutId="desktopNavUnderline"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 380, damping: 32 }
                  }
                  className={`absolute left-0 right-0 -bottom-[6px] h-[2px] rounded-full ${underlineBg}`}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Right: Desktop Speaker Icon + SOUND OFF / SOUND ON | Mobile & Tablet Hamburger */}
      <div className="min-w-[84px] flex items-center justify-end">
        {onToggleMusic && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMusic();
            }}
            aria-label={musicEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
            aria-pressed={musicEnabled}
            className={`hidden lg:inline-flex items-center gap-2.5 pointer-events-auto transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[4px] rounded-sm select-none ${soundClasses}`}
          >
            {musicEnabled ? (
              <>
                <span className="inline-flex items-center gap-[3px]">
                  <Volume2 className="w-[17px] h-[17px] stroke-[1.6]" />
                  <span className="inline-flex items-end gap-[1.5px] h-2.5" aria-hidden="true">
                    <span
                      className={`w-[1.5px] h-2.5 rounded-full origin-bottom sound-bar-1 ${
                        isDark ? 'bg-[#F3E3D8]' : 'bg-[#5a0f1e]'
                      }`}
                    />
                    <span
                      className={`w-[1.5px] h-2 rounded-full origin-bottom sound-bar-2 ${
                        isDark ? 'bg-[#F3E3D8]' : 'bg-[#5a0f1e]'
                      }`}
                    />
                    <span
                      className={`w-[1.5px] h-2.5 rounded-full origin-bottom sound-bar-3 ${
                        isDark ? 'bg-[#F3E3D8]' : 'bg-[#5a0f1e]'
                      }`}
                    />
                  </span>
                </span>
                <span className="font-caps text-[13px] tracking-[0.2em]">
                  SOUND ON
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-[17px] h-[17px] stroke-[1.5]" />
                <span className="font-caps text-[13px] tracking-[0.2em]">
                  SOUND OFF
                </span>
              </>
            )}
          </button>
        )}

        {/* Mobile & Tablet (<1024px) Minimal Blended Hamburger Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenMenu();
          }}
          aria-label="Open navigation menu"
          className="lg:hidden pointer-events-auto p-2 -mr-2 rounded-full hover:opacity-70 transition-all active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A97E] focus-visible:outline-offset-[3px]"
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
      </div>
    </motion.header>
  );
}
