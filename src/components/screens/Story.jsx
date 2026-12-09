import React, { useState } from 'react';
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
  const { screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center bg-[#EAE0D5] overflow-hidden select-none">
      {/* Instant 0ms LQIP blurred backdrop while crisp WebP decodes */}
      <img
        src={STORY_LQIP}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-md pointer-events-none"
      />

      {/* Full-bleed Moorish Arch with Bougainvillea & Lantern */}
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

      {/* Subtle warm atmospheric darkening inside lower arch for play button & label contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/45 pointer-events-none"
      />

      {/* Centered Glass Play Button & "Our Story" Label */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center mt-40"
      >
        <button
          type="button"
          onClick={() => {
            setVideoError(false);
            setModalOpen(true);
          }}
          aria-label="Play Our Story video"
          className="w-[50px] h-[50px] rounded-full bg-white/18 backdrop-blur-md border border-[#F3E9E0]/80 flex items-center justify-center text-[#F3E9E0] shadow-[0_8px_24px_rgba(0,0,0,0.28)] hover:scale-105 hover:bg-white/25 active:scale-95 transition-all"
        >
          <Play className="w-4 h-4 fill-[#F3E9E0] text-[#F3E9E0] ml-0.5" />
        </button>

        <span className="mt-5 font-serif-display text-[20px] tracking-[0.03em] text-[#F3E9E0] drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
          {screens.story.title}
        </span>
      </motion.div>

      {/* Video Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 z-50 bg-[#1B0509]/85 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full rounded-[16px] overflow-hidden bg-[#26070E] border border-[#C9A97E]/30 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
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
                  autoPlay
                  playsInline
                  onError={() => setVideoError(true)}
                  className="w-full max-h-[70vh] object-cover bg-black"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
