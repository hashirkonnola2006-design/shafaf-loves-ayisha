import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';

/**
 * Top bar:
 * - Mobile & Tablet (<1024px): subtle monogram top-left + blended minimal hamburger button top-right.
 * - Desktop (1024px+): fixed stationary stationery header (top: 24px, left/right: 40px) with
 *   "S | A" monogram left, centered frosted glass pill nav with sliding highlight pill, and
 *   44px frosted circular sound toggle right — auto-contrasted for light cream and dark velvet slides.
 */
export function HeaderBar({
  isDark = false,
  rightDark,
  mobileRightDark = false,
  hideLogo = false,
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

  // Light cream slide vs dark velvet slide frosted glass themes for desktop (lg+)
  const pillShellStyle = isDark
    ? {
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(14px) saturate(1.2)',
        WebkitBackdropFilter: 'blur(14px) saturate(1.2)',
        border: '1px solid rgba(255, 240, 232, 0.16)',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.28)',
      }
    : {
        background: 'rgba(255, 250, 244, 0.65)',
        backdropFilter: 'blur(14px) saturate(1.2)',
        WebkitBackdropFilter: 'blur(14px) saturate(1.2)',
        border: '1px solid rgba(90, 15, 30, 0.12)',
        boxShadow: '0 8px 30px rgba(90, 15, 30, 0.10)',
      };

  const linkInactiveClasses = isDark
    ? 'text-[#F3E3D8]/75 hover:text-[#F3E3D8] hover:bg-white/[0.10] focus-visible:outline-[#F3E3D8]'
    : 'text-[#5a0f1e]/75 hover:text-[#5a0f1e] hover:bg-[#5a0f1e]/[0.07] focus-visible:outline-[#5a0f1e]';

  const linkActiveTextClasses = isDark
    ? 'text-[#4A0B17] focus-visible:outline-[#F3E3D8]'
    : 'text-[#f6ece0] focus-visible:outline-[#5a0f1e]';

  const activePillBg = isDark ? 'bg-[#f3e3d8]' : 'bg-[#5a0f1e]';

  const soundCircleIconColor = isDark
    ? 'text-[#F3E3D8] focus-visible:outline-[#F3E3D8]'
    : 'text-[#5a0f1e] focus-visible:outline-[#5a0f1e]';

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 safe-top pt-5 md:px-10 md:pt-7 lg:pt-0 lg:top-6 lg:left-10 lg:right-10 lg:px-0 pointer-events-none"
    >
      {/* Left: Couple Monogram (hidden on Cover screen since center hero already features it) */}
      <div className="min-w-[68px] flex items-center">
        {hideLogo ? (
          <span aria-hidden="true" />
        ) : (
          <button
            type="button"
            onClick={() => onNavigate?.(0)}
            className={`pointer-events-auto font-serif-display text-[15px] md:text-[18px] lg:text-[26px] font-normal tracking-[0.14em] select-none transition-colors duration-300 hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] rounded-sm ${textColor} ${
              leftIsDark ? 'focus-visible:outline-[#F3E3D8]' : 'focus-visible:outline-[#5a0f1e]'
            }`}
            aria-label="Couple monogram — return to cover"
          >
            {INVITATION_CONFIG.couple.monogram}
          </button>
        )}
      </div>

      {/* Center: Floating Frosted Pill Nav (1024px+ Desktop on ALL screens) */}
      <nav
        aria-label="Desktop section navigation"
        className="hidden lg:flex items-center gap-1 rounded-full pointer-events-auto transition-all duration-300"
        style={{ ...pillShellStyle, padding: '8px 10px' }}
      >
        {INVITATION_CONFIG.menuItems.map((item) => {
          const isActive = currentScreen === item.screenIndex;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.stopPropagation();
                onNavigate?.(item.screenIndex);
              }}
              className={`relative px-2.5 xl:px-[18px] py-1.5 rounded-full font-serif-display font-medium text-[13px] xl:text-[15px] tracking-[0.12em] uppercase transition-all duration-250 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] select-none whitespace-nowrap ${
                isActive ? linkActiveTextClasses : linkInactiveClasses
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="desktopActiveNavPill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 360, damping: 32, mass: 0.9 }
                  }
                  className={`absolute inset-0 rounded-full shadow-[0_2px_10px_rgba(42,5,9,0.18)] ${activePillBg}`}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right: Desktop 44px Frosted Sound Toggle | Mobile & Tablet Minimal Blended Hamburger */}
      <div className="min-w-[68px] flex items-center justify-end">
        {/* Desktop 44px Frosted Circular Sound Toggle */}
        {onToggleMusic && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMusic();
            }}
            aria-label={musicEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
            aria-pressed={musicEnabled}
            style={pillShellStyle}
            className={`hidden lg:flex w-[44px] h-[44px] rounded-full items-center justify-center pointer-events-auto transition-all duration-250 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] ${soundCircleIconColor}`}
          >
            {musicEnabled ? (
              <span className="flex items-center gap-[3px]">
                <Volume2 className="w-4 h-4 stroke-[1.75]" />
                <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                  <span
                    className={`w-[2px] h-3 rounded-full origin-bottom sound-bar-1 ${
                      isDark ? 'bg-[#F3E3D8]' : 'bg-[#5a0f1e]'
                    }`}
                  />
                  <span
                    className={`w-[2px] h-2.5 rounded-full origin-bottom sound-bar-2 ${
                      isDark ? 'bg-[#F3E3D8]' : 'bg-[#5a0f1e]'
                    }`}
                  />
                  <span
                    className={`w-[2px] h-3 rounded-full origin-bottom sound-bar-3 ${
                      isDark ? 'bg-[#F3E3D8]' : 'bg-[#5a0f1e]'
                    }`}
                  />
                </span>
              </span>
            ) : (
              <VolumeX className="w-[18px] h-[18px] stroke-[1.6] opacity-85" />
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
