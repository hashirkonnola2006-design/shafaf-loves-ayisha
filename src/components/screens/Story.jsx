import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';

const STORY_LQIP =
  'data:image/webp;base64,UklGRmoBAABXRUJQVlA4IF4BAAAwCACdASoYACoAPtFgo02oJaKiKrgMAQAaCWMAt7wJraGugXI/IZ8CDab4rRaAIrI6z2umzYynKFYviY8ZvwL/ceZRLdUr46RZAAD+4AkVmh9iOqx23jCKsxMz/ycmtoWqUoAbDHlf/nDV+StRyVnKpas2O0WeD9ta5TI5HVgrGmzv04xIiN3jA/iNmeHSBweFu+iwGNdrYCz1MLuD9L4yWrKSzCFHsJ7oAXCJJZrd6wFVWXlZB8FktJSeFvhJqeMx8uhZinZyVdV8oLRy2wZSWHMqdVQiMAF7HhhSi95lZVreF4594+iqdjHCr1MLp46iZxMOACjT7Qr1ympI3vYc7kUquYfQMZoavIHM+ifkUZrFxk2MJij7HYe0G6VRNDwbkw+aiHebM5lOsj2lw2KZGqWvInVkgF/Bq2Srw+t6yLfL2rq/bOUOr/sa/AhS5HCoPIa56RdSBVGzh2yAAA==';

/**
 * Screen 10: Full-bleed carved Moorish arch with bougainvillea & hanging lantern,
 * instant LQIP blur preview, glass circular Play button, "Our Story" label, and video modal.
 */
export function Story() {
  const prefersReducedMotion = useReducedMotion();
  const [modalOpen, setModalOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const { couple, screens } = INVITATION_CONFIG;
  const opener = useRef(null);
  const closeButton = useRef(null);
  const panel = useRef(null);

  const openVideo = (event) => {
    opener.current = event.currentTarget;
    setVideoError(false);
    setModalOpen(true);
  };

  useEffect(() => {
    if (!modalOpen) return undefined;
    closeButton.current?.focus({ preventScroll: true });
    const keyboard = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setModalOpen(false);
        return;
      }
      const controls = panel.current?.querySelectorAll('button, video[controls]');
      if (event.key !== 'Tab' || !controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', keyboard);
    return () => {
      document.removeEventListener('keydown', keyboard);
      opener.current?.focus({ preventScroll: true });
    };
  }, [modalOpen]);

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center bg-transparent overflow-hidden select-none">
      {/* Mobile-only (< md): Instant 0ms LQIP & Moorish Arch smoothly feathered at top & bottom */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 pointer-events-none overflow-hidden"
      >
        <img
          src={STORY_LQIP}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-md pointer-events-none"
        />

        <img
          src="/assets/arch-bougainvillea-lantern-800.webp"
          decoding="async"
          fetchPriority="high"
          onLoad={() => setImgLoaded(true)}
          onError={(e) => {
            if (!e.currentTarget.dataset.fallback) {
              e.currentTarget.dataset.fallback = '1';
              e.currentTarget.src = '/assets/arch-bougainvillea-lantern.webp';
            }
          }}
          alt="White carved Moorish archway with cascading magenta bougainvillea and hanging lantern"
          className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-opacity duration-300 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/45 pointer-events-none"
        />
      </div>

      {/* Mobile Centered Glass Play Button & "Our Story" Label */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex md:hidden flex-col items-center mt-40"
      >
        <button
          type="button"
          onClick={openVideo}
          aria-label="Play Our Story video"
          className="w-[50px] h-[50px] rounded-full bg-white/18 backdrop-blur-md border border-[#F3E9E0]/80 flex items-center justify-center text-[#F3E9E0] shadow-[0_8px_24px_rgba(0,0,0,0.28)] hover:scale-105 hover:bg-white/25 active:scale-95 transition-all"
        >
          <Play className="w-4 h-4 fill-[#F3E9E0] text-[#F3E9E0] ml-0.5" />
        </button>

        <span className="mt-5 font-serif-display text-[20px] tracking-[0.03em] text-[#F3E9E0] drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
          {screens.story.title}
        </span>
      </motion.div>

      {/* Tablet & Desktop (md+): Two-Column Editorial Spread over Shared Cotton Paper */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute -bottom-8 -left-8 w-[240px] lg:w-[clamp(280px,22vw,370px)] h-[240px] lg:h-auto object-contain opacity-65 lg:opacity-80 sepia-[0.42] brightness-[0.94] contrast-[1.06] pointer-events-none"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:grid md:grid-cols-[0.95fr_1.05fr] items-center gap-10 lg:gap-16 w-full max-w-[900px] lg:max-w-[1040px] px-10 lg:px-12 relative z-10"
      >
        {/* Left Editorial Column */}
        <div className="flex flex-col items-start text-left">
          <span className="font-caps text-[11px] tracking-[0.26em] text-[#6B1626]/80 uppercase">
            {screens.cover.subtitle}
          </span>

          <h2 className="mt-4 font-serif-display italic text-[46px] lg:text-[52px] font-normal text-[#5A1220] leading-[1.08]">
            {screens.story.title}
          </h2>

          <div className="w-12 h-[1px] bg-[#6B1626]/40 mt-5" />

          <p className="mt-5 font-serif-display text-[22px] tracking-[0.22em] text-[#5A1220]/90">
            {couple.groomName} <span className="italic font-normal tracking-normal">&amp;</span> {couple.brideName}
          </p>

          <button
            type="button"
            onClick={openVideo}
            className="mt-8 px-7 py-3 rounded-full bg-[#5A1220] hover:bg-[#6B1626] text-[#F3E9E0] font-serif-display text-[17.5px] tracking-[0.04em] inline-flex items-center gap-3 shadow-[0_8px_20px_rgba(63,11,22,0.22)] active:scale-[0.98] transition-all"
          >
            <Play className="w-4 h-4 fill-[#F3E9E0] text-[#F3E9E0]" />
            <span>Watch Video</span>
          </button>
        </div>

        {/* Right Arched Story Portal Frame */}
        <div className="relative w-full max-w-[310px] lg:max-w-[350px] h-[400px] lg:h-[450px] mx-auto rounded-t-[220px] rounded-b-[18px] overflow-hidden shadow-[0_22px_50px_rgba(65,18,24,0.22)] border border-[#6B1626]/20 bg-[#EAE0D5]">
          <img
            src={STORY_LQIP}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-md pointer-events-none"
          />
          <img
            src="/assets/arch-bougainvillea-lantern-800.webp"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={(e) => {
              if (!e.currentTarget.dataset.fallback) {
                e.currentTarget.dataset.fallback = '1';
                e.currentTarget.src = '/assets/arch-bougainvillea-lantern.webp';
              }
            }}
            alt="White carved Moorish archway with cascading magenta bougainvillea and hanging lantern"
            className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-opacity duration-300 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/40 pointer-events-none"
          />
          <button
            type="button"
            onClick={openVideo}
            aria-label="Play Our Story video"
            className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[58px] h-[58px] rounded-full bg-white/22 backdrop-blur-md border border-[#F3E9E0]/85 flex items-center justify-center text-[#F3E9E0] shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:scale-105 hover:bg-white/30 active:scale-95 transition-all"
          >
            <Play className="w-5 h-5 fill-[#F3E9E0] text-[#F3E9E0] ml-0.5" />
          </button>
        </div>
      </motion.div>

      {/* Video Modal rendered via portal above fixed header & pagination */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setModalOpen(false)}
                className="fixed inset-0 z-[70] bg-[#1B0509]/85 backdrop-blur-sm flex items-center justify-center p-5"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  ref={panel}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Our Story video"
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full md:max-w-[660px] rounded-[16px] overflow-hidden bg-[#26070E] border border-[#C9A97E]/30 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    ref={closeButton}
                    aria-label="Close video"
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 text-[#F3E9E0] flex items-center justify-center hover:bg-black/80 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {videoError ? (
                    <div className="p-8 text-center text-[#F3E9E0]">
                      <p className="font-serif-display italic text-[20px]">
                        {screens.story.title}
                      </p>
                      <p className="mt-2 font-serif-display text-[14px] text-[#E6D6C9]/80">
                        Story film coming soon.
                      </p>
                    </div>
                  ) : (
                    <video
                      src={screens.story.videoSrc}
                      poster={screens.story.posterSrc}
                      controls
                      tabIndex={0}
                      autoPlay
                      playsInline
                      onError={() => setVideoError(true)}
                      className="w-full max-h-[70vh] object-cover bg-black"
                    />
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
