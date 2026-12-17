import React, { useEffect, useRef } from 'react';
import { ArrowLeft, Volume2, VolumeX, X } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';
import { OliveLeafIcon } from './OliveLeafIcon';

/**
 * Full-screen cream cotton-paper editorial navigation overlay
 * with numbered sections, active olive-leaf indicator, right gypsophila sprig, and Ambient Sound toggle.
 */
export function DrawerMenu({
  isOpen,
  onClose,
  currentScreen,
  onNavigate,
  musicEnabled,
  onToggleMusic,
  availableScreensCount,
}) {
  const closeRef = useRef(null);
  const bodyRef = useRef(null);
  useEffect(() => {
    if (!isOpen) return undefined;
    const opener = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);
  if (!isOpen) return null;
  return (
      <nav id="invitation-menu" aria-label="Invitation sections" ref={bodyRef}
          onKeyDown={(event) => {
            if (event.key !== 'Tab') return;
            const buttons = bodyRef.current?.querySelectorAll('button:not(:disabled)');
            const first = buttons?.[0];
            const last = buttons?.[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first?.focus();
            }
          }}
          onClick={(e) => e.stopPropagation()}
          className="invitation-drawer absolute inset-0 z-50 w-full h-full bg-cream-paper-fallback text-[#4E0E1A] flex flex-col justify-between overflow-y-auto overflow-x-hidden overscroll-contain select-none"
        >
          {/* Cream Cotton Paper Texture */}
          <img
            src="/assets/cream-paper-texture-800.webp"
            decoding="async"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Right-side Gypsophila Botanical Sprig */}
          <img
            src="/assets/gypsophila-corner-800.webp"
            decoding="async"
            alt=""
            aria-hidden="true"
            className="absolute -right-6 bottom-[175px] w-[265px] h-[265px] object-contain scale-x-[-1] opacity-95 sepia-[0.42] brightness-[0.94] contrast-[1.06] pointer-events-none drop-shadow-[0_6px_12px_rgba(45,12,18,0.12)]"
          />

          {/* Top Header */}
          <div className="relative z-10 shrink-0 px-8 md:px-14 md:w-full md:max-w-[540px] md:mx-auto safe-top pt-8 md:pt-10">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-serif-display text-[22px] tracking-[0.14em] text-[#4E0E1A] block leading-none">
                  {INVITATION_CONFIG.couple.monogram}
                </span>
                <span className="font-caps text-[10px] tracking-[0.26em] text-[#4E0E1A]/85 uppercase mt-2 block">
                  {INVITATION_CONFIG.screens.cover.subtitle}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                ref={closeRef}
                aria-label="Close navigation menu"
                className="min-h-11 min-w-11 grid place-items-center -mr-1.5 -mt-1 text-[#4E0E1A] hover:opacity-70 transition-opacity focus-visible:outline focus-visible:outline-[#5a0f1e] rounded"
              >
                <X className="w-[22px] h-[22px] stroke-[1.35]" />
              </button>
            </div>

            <div className="h-[1px] w-full bg-[#5A1220]/45 mt-6" />

            {/* Numbered Editorial Links */}
            <ul className="mt-7 space-y-2">
              {INVITATION_CONFIG.menuItems.map((item, idx) => {
                const isActive = currentScreen === item.screenIndex;
                const isReady = item.screenIndex < availableScreensCount;
                const num = String(idx + 1).padStart(2, '0');

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={isActive ? 'location' : undefined}
                      disabled={!isReady}
                      onClick={() => {
                        if (!isReady) return;
                        onNavigate(item.screenIndex);
                        onClose();
                      }}
                      className={`min-h-11 w-full text-left py-1 flex items-center transition-opacity ${
                        isReady
                          ? 'hover:opacity-70'
                          : 'opacity-35 cursor-not-allowed'
                      }`}
                    >
                      <span className="font-caps text-[11px] tracking-[0.12em] text-[#8A6F6A] w-8 shrink-0">
                        {num}
                      </span>
                      <span
                        className={`font-serif-display text-[24px] leading-[1.32] tracking-[0.01em] text-[#4E0E1A] ${
                          isActive ? 'italic' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <OliveLeafIcon className="w-10 h-5 text-[#4E0E1A]/85 ml-2.5 shrink-0" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Footer Controls */}
          <div className="relative z-10 shrink-0 px-8 md:px-14 md:w-full md:max-w-[540px] md:mx-auto safe-bottom pb-8 md:pb-10">
            <div className="h-[1px] w-full bg-[#5A1220]/45 mb-5" />

            <button
              type="button"
              onClick={() => {
                onNavigate(0);
                onClose();
              }}
              className="inline-flex items-center gap-3 text-[#4E0E1A] hover:opacity-75 transition-opacity"
            >
              <ArrowLeft className="w-4 h-4 stroke-[1.4]" />
              <span className="font-serif-display text-[16px] tracking-[0.03em]">
                Return to Cover
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              className="mt-4 min-h-11 w-full flex items-center justify-between text-[#4E0E1A] hover:opacity-75 transition-opacity"
            >
              <span className="font-serif-display italic text-[16.5px] tracking-[0.02em]">
                Ambient Sound
              </span>
              <span className="flex items-center gap-2 font-caps text-[12px] tracking-[0.18em]">
                {musicEnabled ? (
                  <>
                    <Volume2 className="w-4 h-4 stroke-[1.4]" />
                    ON
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 stroke-[1.4]" />
                    OFF
                  </>
                )}
              </span>
            </button>
          </div>
        </nav>
  );
}
