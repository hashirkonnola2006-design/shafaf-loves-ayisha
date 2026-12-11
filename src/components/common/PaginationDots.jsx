import React from 'react';

/**
 * Bottom 3-dot pagination indicator shown cleanly on screens 3–12 across mobile, tablet, and desktop.
 */
export function PaginationDots({
  screenIndex,
  onNavigate,
  isDark = false,
  mobileDark = false,
}) {
  if (screenIndex < 2) return null;

  // Screens 3-5 -> dot 0; 6-9 -> dot 1; 10-12 -> dot 2
  const activeDot = screenIndex <= 4 ? 0 : screenIndex <= 8 ? 1 : 2;
  const targets = [2, 5, 9];

  return (
    <div
      className="absolute bottom-5 md:bottom-6 lg:top-[89%] lg:-translate-y-1/2 lg:bottom-auto left-0 right-0 z-20 flex items-center justify-center safe-bottom lg:pb-0 pointer-events-none"
      aria-label="Section progress"
    >
      <div className="flex items-center gap-2.5 lg:gap-[14px] pointer-events-auto">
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
    </div>
  );
}
