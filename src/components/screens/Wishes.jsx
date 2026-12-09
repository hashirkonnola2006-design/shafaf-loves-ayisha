import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Heart, Pencil, Send, X } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';
import { wishesService } from '../../services/wishesService';

/**
 * Screen 8: Send Your Wishes.
 * Mobile: single column form + top 3 wishes.
 * Tablet & Desktop (md+): two-column spread with wish composer on the left and scrollable wishes feed on the right.
 */
export function Wishes() {
  const prefersReducedMotion = useReducedMotion();
  const { screens } = INVITATION_CONFIG;

  const [wishes, setWishes] = useState(screens.wishes.defaultWishes);
  const [message, setMessage] = useState('');
  const [guestName, setGuestName] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showAllModal, setShowAllModal] = useState(false);

  useEffect(() => {
    let active = true;
    wishesService.list().then((items) => {
      if (active) setWishes(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const updated = await wishesService.add({
      name: guestName,
      message,
    });
    setWishes(updated);
    setMessage('');
    setGuestName('');
    setIsFocused(false);
  };

  const handleToggleLike = async (id) => {
    const updated = await wishesService.toggleLike(id);
    setWishes(updated);
  };

  const visibleWishes = wishes.slice(0, 3);

  return (
    <section
      onTouchStart={(e) => e.stopPropagation()}
      className="relative w-full h-full flex flex-col md:justify-center items-center justify-start pt-[78px] md:pt-10 bg-cream-paper-fallback overflow-hidden select-none px-6 md:px-10"
    >
      {/* Cream Cotton Paper Background */}
      <img
        src="/assets/cream-paper-texture-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[900px] flex flex-col md:grid md:grid-cols-[0.95fr_1.05fr] md:items-start md:gap-10"
      >
        {/* Left Column: Heading & Composer */}
        <div className="w-full flex flex-col items-center md:items-start">
          <h2 className="font-serif-display text-[31px] md:text-[36px] font-medium text-[#4E0E1A] text-center md:text-left leading-tight">
            {screens.wishes.title}
          </h2>
          <p className="hidden md:block mt-2 font-serif-display italic text-[17px] text-[#8A6F6A]">
            Leave a heartfelt prayer or blessing for the couple.
          </p>

          <form
            onSubmit={handleSubmit}
            className="w-full mt-5 md:mt-6 flex flex-col items-center md:items-start"
          >
            <div className="w-full rounded-[12px] border border-[#8A6F6A]/55 bg-[#FAF4EF]/25 px-4 py-3">
              <div className="flex items-start gap-2.5">
                <Pencil className="w-[17px] h-[17px] text-[#4E0E1A] shrink-0 mt-1 stroke-[1.5]" />
                <textarea
                  rows={2}
                  value={message}
                  onFocus={() => setIsFocused(true)}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={screens.wishes.placeholder}
                  aria-label="Write your wedding wish"
                  className="w-full min-h-[54px] md:min-h-[88px] bg-transparent resize-none font-serif-display italic text-[16px] leading-[1.4] text-[#4E0E1A] placeholder:text-[#4E0E1A]/75 focus:outline-none"
                />
              </div>

              {(isFocused || message.length > 0 || guestName.length > 0) && (
                <div className="mt-1.5 pt-1.5 border-t border-[#8A6F6A]/25">
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your name (optional)"
                    aria-label="Your name"
                    className="w-full bg-transparent text-[14px] text-[#4E0E1A] placeholder:text-[#8A6F6A]/85 focus:outline-none font-serif-display"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="mt-4 w-[66%] max-w-[240px] py-2.5 rounded-full bg-[#56101D] hover:bg-[#6B1626] text-[#F3E9E0] font-serif-display text-[17.5px] tracking-[0.02em] inline-flex items-center justify-center gap-2.5 shadow-[0_6px_16px_rgba(63,11,22,0.2)] transition-all active:scale-[0.98]"
            >
              <span>{screens.wishes.submitLabel}</span>
              <Send className="w-4 h-4 stroke-[1.5]" />
            </button>
          </form>
        </div>

        {/* Right Column: Wishes List */}
        <div className="w-full flex flex-col items-center md:items-stretch">
          <div
            onWheel={(e) => e.stopPropagation()}
            className="w-full mt-5 md:mt-0 space-y-3 md:max-h-[380px] md:overflow-y-auto md:pr-1"
          >
            <AnimatePresence initial={false}>
              {visibleWishes.map((wish) => (
                <motion.article
                  key={wish.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: -12, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[12px] border border-[#8A6F6A]/50 bg-[#FAF4EF]/25 px-4 py-2.5 md:py-3 text-left"
                >
                  <h3 className="font-serif-display font-bold text-[16.5px] text-[#4E0E1A] leading-tight">
                    {wish.name}
                  </h3>
                  <p className="font-serif-display text-[15.5px] leading-[1.32] text-[#4E0E1A] mt-0.5">
                    {wish.message}{' '}
                    <button
                      type="button"
                      onClick={() => handleToggleLike(wish.id)}
                      aria-label={wish.liked ? 'Unlike wish' : 'Like wish'}
                      className="inline-flex items-center align-middle ml-1 text-[#4E0E1A] hover:scale-110 transition-transform"
                    >
                      <Heart
                        className={`w-[14px] h-[14px] stroke-[1.6] transition-colors ${
                          wish.liked
                            ? 'fill-[#56101D] text-[#56101D]'
                            : 'text-[#4E0E1A]'
                        }`}
                      />
                    </button>
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="mt-5 md:self-start font-serif-display text-[17px] text-[#4E0E1A] inline-flex items-center gap-2 hover:opacity-75 transition-opacity"
          >
            <span>{screens.wishes.viewAllLabel}</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </motion.div>

      {/* All Wishes Modal Sheet */}
      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAllModal(false)}
            className="absolute inset-0 z-40 bg-[#2A060D]/55 backdrop-blur-[2px] flex items-end md:items-center justify-center p-4"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: 40, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              className="w-full max-w-[520px] max-h-[75%] rounded-[20px] bg-[#F5ECE4] border border-[#6B1626]/15 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#6B1626]/10">
                <h3 className="font-serif-display text-[20px] text-[#4E0E1A]">
                  All Wishes ({wishes.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAllModal(false)}
                  aria-label="Close wishes modal"
                  className="p-1 rounded-full text-[#8A6F6A] hover:text-[#4E0E1A]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 overflow-y-auto space-y-2.5">
                {wishes.map((wish) => (
                  <div
                    key={wish.id}
                    className="rounded-[12px] border border-[#8A6F6A]/45 bg-[#FAF4EF]/45 px-4 py-2.5 text-left"
                  >
                    <h4 className="font-serif-display font-bold text-[15.5px] text-[#4E0E1A]">
                      {wish.name}
                    </h4>
                    <p className="font-serif-display text-[15px] leading-[1.35] text-[#4E0E1A] mt-0.5">
                      {wish.message}{' '}
                      <button
                        type="button"
                        onClick={() => handleToggleLike(wish.id)}
                        aria-label={wish.liked ? 'Unlike wish' : 'Like wish'}
                        className="inline-flex items-center align-middle ml-1"
                      >
                        <Heart
                          className={`w-[14px] h-[14px] stroke-[1.6] ${
                            wish.liked
                              ? 'fill-[#56101D] text-[#56101D]'
                              : 'text-[#4E0E1A]'
                          }`}
                        />
                      </button>
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
