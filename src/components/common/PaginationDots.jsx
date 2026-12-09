import React from 'react';

/**
 * Bottom 3-dot pagination indicator shown on screens 3–12.
 * Maps the main invitation screens across 3 clusters with the active dot in burgundy.
 */
export function PaginationDots({ screenIndex, onNavigate, isDark = false }) {
  if (screenIndex < 2) return null;

  // Screens 3-5 -> dot 0; 6-9 -> dot 1; 10-12 -> dot 2
  const activeDot = screenIndex <= 4 ? 0 : screenIndex <= 8 ? 1 : 2;
  const targets = [2, 5, 9];

  return (
    <div
      className="absolute bottom-5 left-0 right-0 z-30 flex items-center justify-center gap-2 safe-bottom pointer-events-auto"
      aria-label="Section progress"
    >
      {[0, 1, 2].map((dotIdx) => {
        const isActive = dotIdx === activeDot;
        const activeColor = isDark ? 'bg-[#F3E9E0]' : 'bg-[#5A1220]';
        const inactiveColor = isDark
          ? 'bg-[#F3E9E0]/35 hover:bg-[#F3E9E0]/60'
          : 'bg-[#5A1220]/30 hover:bg-[#5A1220]/55';

        return (
          <button
            key={dotIdx}
            type="button"
            aria-label={`Jump to section ${dotIdx + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              onNavigate?.(targets[dotIdx]);
            }}
            className={`w-[5.5px] h-[5.5px] rounded-full transition-all duration-300 ${
              isActive ? `${activeColor} scale-110` : inactiveColor
            }`}
          />
        );
      })}
    </div>
  );
}
