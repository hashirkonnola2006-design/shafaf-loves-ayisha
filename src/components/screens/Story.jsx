import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';

/**
 * Screen 10: Full-bleed carved Moorish arch with bougainvillea & hanging lantern,
 * glass circular Play button, "Our Story" label, and video modal.
 */
export function Story() {
  const prefersReducedMotion = useReducedMotion();
  const [modalOpen, setModalOpen] = useState(false);
  const { screens } = INVITATION_CONFIG;

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center bg-[#3B181E] overflow-hidden select-none">
      {/* Full-bleed Moorish Arch with Bougainvillea & Lantern */}
      <img
        src="/assets/arch-bougainvillea-lantern.webp"
        srcSet="/assets/arch-bougainvillea-lantern-800.webp 720w, /assets/arch-bougainvillea-lantern.webp 1080w"
        sizes="(max-width: 430px) 100vw, 430px"
        alt="White carved Moorish archway with cascading magenta bougainvillea and hanging lantern"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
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
          onClick={() => setModalOpen(true)}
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
              className="relative w-full rounded-[16px] overflow-hidden bg-black border border-[#C9A97E]/30 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 text-[#F3E9E0] flex items-center justify-center hover:bg-black/80 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <video
                src={screens.story.videoSrc}
                poster={screens.story.posterSrc}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[70vh] object-cover bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
