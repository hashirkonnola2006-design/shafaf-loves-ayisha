import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';

/**
 * Top bar present on screens:
 * - Mobile & Tablet (<1024px): monogram top-left (hidden on Cover) + hamburger menu button top-right.
 * - Desktop (1024px+): monogram top-left + inline editorial section links + sound toggle on content screens.
 */
export function HeaderBar({
  isDark = false,
  rightDark,
  mobileRightDark = false,
  hideLogo = false,
  frostedCircle = false,
  frostedCircleMd = false,
  currentScreen = 0,
  onNavigate,
  musicEnabled = false,
  onToggleMusic,
  onOpenMenu,
}) {
  const leftIsDark = isDark;
  const rightIsDark = rightDark !== undefined ? rightDark : isDark;

  const textColor = leftIsDark ? 'text-[#F3E9E0]' : 'text-[#5a0f1e]';
  const lineColor = rightIsDark
    ? 'bg-[#F3E9E0]/90'
    : mobileRightDark
      ? 'bg-[#F3E9E0]/90 md:bg-[#5a0f1e]'
      : 'bg-[#5a0f1e]';
  const navTextColor = isDark ? 'text-[#E6D6C9]/80 hover:text-[#F3E9E0]' : 'text-[#6B1626]/75 hover:text-[#5a0f1e]';
  const navActiveColor = isDark ? 'text-[#F3E9E0] font-medium' : 'text-[#5a0f1e] font-semibold';

  const circleClasses = frostedCircle
    ? 'w-[44px] h-[44px] rounded-full bg-white/55 backdrop-blur-[8px] border border-white/60 shadow-[0_4px_16px_rgba(90,40,40,0.12)] flex items-center justify-center hover:bg-white/75'
    : frostedCircleMd
      ? 'p-2 -mr-2 rounded-full hover:opacity-70 md:p-0 md:mr-0 md:w-[44px] md:h-[44px] md:bg-white/55 md:backdrop-blur-[8px] md:border md:border-white/60 md:shadow-[0_4px_16px_rgba(90,40,40,0.12)] md:flex md:items-center md:justify-center md:hover:bg-white/75'
      : 'p-2 -mr-2 rounded-full hover:opacity-70';
  const barClasses = frostedCircle
    ? 'gap-[4.5px] w-[18px]'
    : frostedCircleMd
      ? 'gap-[5px] w-[22px] md:gap-[4.5px] md:w-[18px]'
      : 'gap-[5px] w-[22px]';

  const showDesktopNav = currentScreen >= 2;

  return (
    <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 md:px-10 safe-top pt-5 md:pt-7 pointer-events-none">
      {hideLogo ? (
        <span aria-hidden="true" />
      ) : (
        <button
          type="button"
          onClick={() => onNavigate?.(0)}
          className={`pointer-events-auto font-serif-display text-[15px] md:text-[18px] font-normal tracking-[0.14em] select-none transition-colors duration-300 hover:opacity-75 ${textColor}`}
          aria-label="Couple monogram — return to cover"
        >
          {INVITATION_CONFIG.couple.monogram}
        </button>
      )}

      {/* Desktop Inline Navigation Bar (visible on 1024px+ on screens 3–12) */}
      {showDesktopNav && (
        <nav
          aria-label="Desktop section navigation"
          className="hidden lg:flex items-center gap-6 pointer-events-auto"
        >
          {INVITATION_CONFIG.menuItems.map((item) => {
            const isActive = currentScreen === item.screenIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate?.(item.screenIndex);
                }}
                className={`relative py-1 font-serif-display text-[15.5px] tracking-[0.04em] transition-colors ${
                  isActive ? navActiveColor : navTextColor
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full ${
                      isDark ? 'bg-[#C9A97E]' : 'bg-[#5a0f1e]'
                    }`}
                  />
                )}
              </button>
            );
          })}

          {onToggleMusic && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMusic();
              }}
              aria-label={musicEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
              className={`ml-2 w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                isDark
                  ? 'border-[#F3E9E0]/25 text-[#F3E9E0]/85 hover:bg-white/10'
                  : 'border-[#5a0f1e]/20 text-[#5a0f1e] hover:bg-[#5a0f1e]/5'
              }`}
            >
              {musicEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 opacity-75" />
              )}
            </button>
          )}
        </nav>
      )}

      {/* Hamburger Menu Button (always shown on Mobile/Tablet, and on Cover/Envelope desktop) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenMenu();
        }}
        aria-label="Open navigation menu"
        className={`pointer-events-auto transition-all active:scale-95 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A97E] ${
          showDesktopNav ? 'lg:hidden' : ''
        } ${circleClasses}`}
      >
        <span className={`flex flex-col ${barClasses}`}>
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
