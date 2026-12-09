import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Bottom 3-dot pagination indicator shown on screens 3–12.
 * On Tablet & Desktop (md+), includes subtle Previous / Next step arrows for mouse navigation.
 */
export function PaginationDots({
  screenIndex,
  totalScreens = 12,
  onNavigate,
  isDark = false,
  mobileDark = false,
}) {
  if (screenIndex < 2) return null;

  // Screens 3-5 -> dot 0; 6-9 -> dot 1; 10-12 -> dot 2
  const activeDot = screenIndex <= 4 ? 0 : screenIndex <= 8 ? 1 : 2;
  const targets = [2, 5, 9];

  const arrowStyle = isDark
    ? 'text-[#F3E9E0]/75 hover:text-[#F3E9E0] border-[#F3E9E0]/30 hover:bg-white/10'
    : 'text-[#5a0f1e] border-[#5a0f1e]/70 hover:bg-[#5a0f1e]/[0.08]';

  return (
    <div
      className="absolute lg:fixed bottom-5 md:bottom-6 lg:top-[89dvh] lg:-translate-y-1/2 lg:bottom-auto left-0 right-0 z-30 flex items-center justify-center gap-4 md:gap-5 safe-bottom lg:pb-0 pointer-events-auto"
      aria-label="Section progress"
    >
      <button
        type="button"
        disabled={screenIndex <= 2}
        onClick={(e) => {
          e.stopPropagation();
          onNavigate?.(Math.max(0, screenIndex - 1));
        }}
        aria-label="Previous section"
        className={`hidden md:flex w-7 h-7 lg:w-[44px] lg:h-[44px] rounded-full border lg:border-[1.5px] items-center justify-center transition-all disabled:opacity-25 disabled:pointer-events-none ${arrowStyle}`}
      >
        <ChevronLeft className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-[1.6]" />
      </button>

      <div className="flex items-center gap-2.5 lg:gap-[14px]">
        {[0, 1, 2].map((dotIdx) => {
          const isActive = dotIdx === activeDot;
          const activeColor = isDark
            ? 'bg-[#F3E9E0]'
            : mobileDark
              ? 'bg-[#F3E9E0] md:bg-[#5a0f1e]'
              : 'bg-[#5a0f1e]';
          const inactiveColor = isDark
            ? 'bg-[#F3E9E0]/35 hover:bg-[#F3E9E0]/60'
            : mobileDark
              ? 'bg-[#F3E9E0]/35 md:bg-[#c9b3ad] md:hover:bg-[#9c827b]'
              : 'bg-[#c9b3ad] hover:bg-[#9c827b]';

          return (
            <button
              key={dotIdx}
              type="button"
              aria-label={`Jump to section ${dotIdx + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                onNavigate?.(targets[dotIdx]);
              }}
              className={`w-[7px] h-[7px] lg:w-[11px] lg:h-[11px] rounded-full transition-all duration-300 ${
                isActive ? `${activeColor} scale-110 lg:scale-100` : inactiveColor
              }`}
            />
          );
        })}
      </div>

      <button
        type="button"
        disabled={screenIndex >= totalScreens - 1}
        onClick={(e) => {
          e.stopPropagation();
          onNavigate?.(Math.min(totalScreens - 1, screenIndex + 1));
        }}
        aria-label="Next section"
        className={`hidden md:flex w-7 h-7 lg:w-[44px] lg:h-[44px] rounded-full border lg:border-[1.5px] items-center justify-center transition-all disabled:opacity-25 disabled:pointer-events-none ${arrowStyle}`}
      >
        <ChevronRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-[1.6]" />
      </button>
    </div>
  );
}
