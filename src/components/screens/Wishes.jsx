import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Heart, Pencil, Send, X } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';
import { BreakpointImage } from '../common/BreakpointImage';
import { makeSubmissionId, wishesService } from '../../services/wishesService';

function WishesOliveSprig({ className = 'h-[36px] w-auto text-[#8a7a3a]' }) {
  return (
    <svg
      viewBox="0 0 36 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M17 48 C16.5 36, 17 22, 19.5 6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M16.8 39 C11.5 37.5, 9 33, 12.2 31.2 C14.8 32.5, 16.5 35.5, 16.8 39 Z" fill="currentColor" fillOpacity="0.88" />
      <path d="M17.2 34 C22.5 33.5, 25.5 29.2, 22.8 27.2 C20 28.2, 18 30.8, 17.2 34 Z" fill="currentColor" fillOpacity="0.82" />
      <path d="M17.4 25 C12 23.2, 10 18.8, 13.5 17.4 C15.8 19, 17.2 21.8, 17.4 25 Z" fill="currentColor" fillOpacity="0.9" />
      <path d="M18.2 20 C23.8 19, 26.8 14.8, 24 12.8 C21.2 14.2, 19.2 16.8, 18.2 20 Z" fill="currentColor" fillOpacity="0.82" />
      <path d="M19 12 C15.2 9.5, 14.8 5.4, 17.8 4.4 C19.5 6.5, 19.8 9.2, 19 12 Z" fill="currentColor" fillOpacity="0.88" />
      <circle cx="15" cy="30" r="1.4" fill="currentColor" fillOpacity="0.95" />
      <circle cx="21" cy="23.5" r="1.4" fill="currentColor" fillOpacity="0.95" />
    </svg>
  );
}

/**
 * Screen 8: Send Your Wishes.
 * Mobile (<768px) & Tablet (768-1023px): preserved compact layout with unlocked touch/wheel scroll navigation.
 * Desktop (1024px+): 3-column luxury stationery editorial spread matching reference
 * (italic "Wishes" accent, ruled composer card, center gold olive-sprig divider,
 * clean horizontal-ruled wish rows with right-aligned hearts, fountain pen & baby's-breath props).
 */
export function Wishes() {
  const prefersReducedMotion = useReducedMotion();
  const { screens, templateMode } = INVITATION_CONFIG;

  const [wishes, setWishes] = useState([]);
  const [message, setMessage] = useState('');
  const [guestName, setGuestName] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showAllModal, setShowAllModal] = useState(false);
  const [listState, setListState] = useState('loading');
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const pending = useRef(false);
  const attempt = useRef(null);
  const dialog = useRef(null);
  const dialogTrigger = useRef(null);
  const openWishes = (event) => {
    dialogTrigger.current = event.currentTarget;
    setShowAllModal(true);
  };

  useEffect(() => {
    if (!showAllModal) return undefined;
    dialog.current?.querySelector('button')?.focus();
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setShowAllModal(false);
      } else if (event.key === 'Tab') {
        const controls = dialog.current?.querySelectorAll('button:not(:disabled)');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      dialogTrigger.current?.focus({ preventScroll: true });
    };
  }, [showAllModal]);

  useEffect(() => {
    let active = true;
    wishesService.list().then((items) => {
      if (active) {
        setWishes(items);
        setListState('ready');
      }
    }).catch(() => {
      if (active) setListState('unavailable');
    });
    return () => { active = false; };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (pending.current || !message.trim()) return;
    const name = guestName.trim();
    const contents = message.trim();
    if (!attempt.current || attempt.current.name !== name || attempt.current.message !== contents) {
      attempt.current = { id: makeSubmissionId(), name, message: contents };
    }
    pending.current = true;
    setSending(true);
    setFeedback(null);
    try {
      await wishesService.add(attempt.current);
      attempt.current = null;
      setMessage('');
      setGuestName('');
      setIsFocused(false);
      if (templateMode) setWishes(await wishesService.list());
      setFeedback({ text: templateMode ? 'Sample wish shown below. Nothing was sent.' : 'Wish received. It will appear here after the hosts approve it.' });
    } catch (error) {
      setFeedback({ text: error.message, error: true });
    } finally {
      pending.current = false;
      setSending(false);
    }
  };

  const handleToggleLike = (id) => {
    const wish = wishes.find((item) => item.id === id);
    if (!wish) return;
    const liked = wishesService.toggleLike(id, wish.liked);
    setWishes((items) => items.map((item) => item.id === id ? { ...item, liked } : item));
  };

  const formFeedback = (
    <>
      <p className="mt-2 text-center text-[14px] leading-snug text-[#4E0E1A]/80">
        {templateMode ? 'Template preview. Sample wishes are only shown on this page and are not sent.' : 'Approved wishes and the name you enter may appear on the invitation.'}
      </p>
      {feedback && <p className="mt-2 text-center text-[16px] text-[#4E0E1A]" role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p>}
    </>
  );
  const emptyState = !wishes.length && (
    <p className="py-3 text-center text-[16px] text-[#4E0E1A]" role="status">
      {listState === 'loading' ? 'Loading wishes?' : listState === 'unavailable' ? 'Published wishes could not load.' : 'No published wishes yet.'}
    </p>
  );

  const visibleWishes = wishes.slice(0, 3);

  return (
    <section className="relative w-full min-h-[inherit] flex flex-col md:justify-center items-center justify-start pt-[78px] pb-9 md:pt-10 lg:py-0 bg-transparent overflow-x-clip overflow-y-visible select-none px-6 md:px-10">

      {/* ======================================================================= */}
      {/* MOBILE & TABLET (<1024px) LAYOUT — Scrollable Navigation Unlocked       */}
      {/* ======================================================================= */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="lg:hidden relative z-10 w-full max-w-[900px] flex flex-col md:grid md:grid-cols-[0.95fr_1.05fr] md:items-start md:gap-10"
      >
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
                  maxLength={500}
                  disabled={sending}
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
                    maxLength={80}
                    disabled={sending}
                    className="w-full bg-transparent text-[14px] text-[#4E0E1A] placeholder:text-[#8A6F6A]/85 focus:outline-none font-serif-display"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={sending || !message.trim()}
              className="mt-4 w-[66%] max-w-[240px] py-2.5 rounded-full bg-[#56101D] hover:bg-[#6B1626] disabled:opacity-65 text-[#F3E9E0] font-serif-display text-[17.5px] tracking-[0.02em] inline-flex items-center justify-center gap-2.5 shadow-[0_6px_16px_rgba(63,11,22,0.2)] transition-all active:scale-[0.98]"
            >
              <span>{sending ? 'Sending?' : screens.wishes.submitLabel}</span>
              <Send className="w-4 h-4 stroke-[1.5]" />
            </button>
            {formFeedback}
          </form>
        </div>

        <div className="w-full flex flex-col items-center md:items-stretch">
          <div className="w-full mt-5 md:mt-0 space-y-3">
            {emptyState}
            <AnimatePresence initial={false}>
              {visibleWishes.slice(0, 2).map((wish) => (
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
                  <h3 className="truncate font-serif-display font-bold text-[16.5px] text-[#4E0E1A] leading-tight">
                    {wish.name}
                  </h3>
                  <p className="font-serif-display text-[15.5px] leading-[1.32] text-[#4E0E1A] mt-0.5">
                    <span className="line-clamp-2 break-words">{wish.message}</span>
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
            onClick={openWishes}
            className="mt-5 md:self-start font-serif-display text-[17px] text-[#4E0E1A] inline-flex items-center gap-2 hover:opacity-75 transition-opacity"
          >
            <span>{screens.wishes.viewAllLabel}</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </motion.div>

      {/* ======================================================================= */}
      {/* DESKTOP (1024px+) EDITORIAL WISHES SPREAD — Matches Reference Design   */}
      {/* ======================================================================= */}

      {/* Bottom-Left Delicate Baby's-Breath & Burgundy Fountain Pen Signature Props */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none z-[5]"
      >
        <img
          src="/assets/gypsophila-corner-800.webp"
          decoding="async"
          alt=""
          className="absolute -left-[4.5%] bottom-[11dvh] w-[clamp(160px,13.5vw,250px)] h-auto object-contain rotate-[14deg] opacity-90 sepia-[0.22] brightness-[0.96] drop-shadow-[4px_8px_12px_rgba(60,30,20,0.18)]"
        />

        <BreakpointImage
          media="(min-width: 64rem)"
          src="/assets/wishes-fountain-pen.webp"
          decoding="async"
          alt=""
          className="absolute -left-[1%] bottom-[2dvh] w-[clamp(220px,18vw,340px)] h-auto object-contain rotate-[4deg] drop-shadow-[6px_12px_16px_rgba(40,12,18,0.28)]"
        />
      </div>

      {/* Main Centered Three-Column Editorial Spread */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:grid grid-cols-[1fr_auto_1.05fr] items-center gap-[clamp(36px,4vw,68px)] relative z-10 w-full max-w-[1000px] xl:max-w-[1120px] -mt-4"
      >
        {/* Left Column: Title + Ruled Stationery Composer Card + Pill Submit */}
        <div className="flex flex-col items-start text-left">
          <h2 className="font-serif-display text-[clamp(40px,3.6vw,58px)] font-medium text-[#5a0f1e] leading-none">
            Send Your <span className="italic font-medium">Wishes</span>
          </h2>

          <p className="mt-2.5 font-serif-display italic text-[clamp(16px,1.35vw,21px)] text-[#5a0f1e]/85">
            Leave a heartfelt prayer or blessing for the couple.
          </p>

          <form onSubmit={handleSubmit} className="w-full mt-6 flex flex-col items-center">
            <div className="w-full rounded-[14px] border border-[#8A6F6A]/55 bg-[#FAF4EF]/35 px-5 py-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.65)]">
              <div className="flex items-start gap-3">
                <Pencil className="w-[18px] h-[18px] text-[#5a0f1e]/85 shrink-0 mt-1 stroke-[1.5]" />
                <div className="relative w-full">
                  <textarea
                    rows={3}
                    value={message}
                    onFocus={() => setIsFocused(true)}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={screens.wishes.placeholder}
                    aria-label="Write your wedding wish"
                  maxLength={500}
                  disabled={sending}
                    className="w-full min-h-[84px] bg-transparent resize-none font-serif-display italic text-[17.5px] leading-[28px] text-[#5a0f1e] placeholder:text-[#5a0f1e]/75 focus:outline-none relative z-10"
                  />
                  {/* Delicate Stationery Ruled Writing Lines matching reference */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[28px] h-[1px] bg-[#8A6F6A]/22"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[56px] h-[1px] bg-[#8A6F6A]/22"
                  />
                </div>
              </div>

              {(isFocused || message.length > 0 || guestName.length > 0) && (
                <div className="mt-2 pt-2 border-t border-[#8A6F6A]/25">
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your name (optional)"
                    aria-label="Your name"
                    maxLength={80}
                    disabled={sending}
                    className="w-full bg-transparent text-[15px] text-[#5a0f1e] placeholder:text-[#8A6F6A]/85 focus:outline-none font-serif-display"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={sending || !message.trim()}
              className="mt-6 w-[250px] py-3 rounded-full bg-[#56101D] hover:bg-[#6B1626] disabled:opacity-65 text-[#F3E9E0] font-serif-display text-[18px] tracking-[0.02em] inline-flex items-center justify-center gap-2.5 shadow-[0_8px_20px_rgba(63,11,22,0.22)] transition-all active:scale-[0.98]"
            >
              <span>{sending ? 'Sending?' : screens.wishes.submitLabel}</span>
              <Send className="w-4 h-4 stroke-[1.5]" />
            </button>
            {formFeedback}
          </form>
        </div>

        {/* Center Gradient Gold Divider with Upright Olive Sprig */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center justify-center h-[38dvh] max-h-[360px] min-h-[260px] w-[32px] shrink-0"
        >
          <div
            className="w-[1px] flex-1"
            style={{
              background:
                'linear-gradient(to bottom, rgba(184,151,90,0) 0%, rgba(184,151,90,0.65) 100%)',
            }}
          />
          <div className="my-[12px] shrink-0">
            <WishesOliveSprig className="h-[38px] w-auto text-[#8a7a3a]/85" />
          </div>
          <div
            className="w-[1px] flex-1"
            style={{
              background:
                'linear-gradient(to bottom, rgba(184,151,90,0.65) 0%, rgba(184,151,90,0) 100%)',
            }}
          />
        </div>

        {/* Right Column: Clean Editorial Horizontal-Ruled Wish Rows */}
        <div className="flex flex-col items-stretch text-left">
          {emptyState}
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
                className="flex items-center justify-between gap-5 py-4 border-b border-[#8A6F6A]/35"
              >
                <div className="min-w-0">
                  <h3 className="font-serif-display font-bold text-[clamp(18px,1.4vw,22px)] text-[#5a0f1e] leading-tight">
                    {wish.name}
                  </h3>
                  <p className="font-serif-display text-[clamp(16px,1.22vw,19.5px)] leading-[1.35] text-[#5a0f1e]/90 mt-1">
                    {wish.message}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleLike(wish.id)}
                  aria-label={wish.liked ? 'Unlike wish' : 'Like wish'}
                  className="p-1.5 shrink-0 text-[#5a0f1e] hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-[17px] h-[17px] stroke-[1.5] transition-colors ${
                      wish.liked
                        ? 'fill-[#56101D] text-[#56101D]'
                        : 'text-[#5a0f1e]/85'
                    }`}
                  />
                </button>
              </motion.article>
            ))}
          </AnimatePresence>

          <button
            type="button"
            onClick={openWishes}
            className="mt-5 self-start font-serif-display text-[clamp(17px,1.3vw,20px)] text-[#5a0f1e] inline-flex items-center gap-2.5 hover:opacity-75 transition-opacity"
          >
            <span>{screens.wishes.viewAllLabel}</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </motion.div>

      {/* All Wishes Modal Sheet rendered via portal above fixed header & pagination */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showAllModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowAllModal(false)}
                onTouchStart={(e) => e.stopPropagation()}
                className="fixed inset-0 z-[70] bg-[#2A060D]/55 backdrop-blur-[2px] flex items-end md:items-center justify-center p-4"
              >
                <motion.div
                  ref={dialog}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="all-wishes-title"
                  initial={prefersReducedMotion ? false : { y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { y: 40, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  onWheel={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  className="w-full max-w-[520px] max-h-[75%] rounded-[20px] bg-[#F5ECE4] border border-[#6B1626]/15 shadow-2xl flex flex-col overflow-hidden"
                >
                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#6B1626]/10">
                    <h3 id="all-wishes-title" className="font-serif-display text-[20px] text-[#4E0E1A]">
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
                  <div className="p-4 overflow-y-auto overscroll-contain space-y-2.5">
                    {emptyState}
                    {wishes.map((wish) => (
                      <div
                        key={wish.id}
                        className="rounded-[12px] border border-[#8A6F6A]/45 bg-[#FAF4EF]/45 px-4 py-2.5 text-left"
                      >
                        <h4 className="font-serif-display font-bold text-[15.5px] text-[#4E0E1A]">
                          {wish.name}
                        </h4>
                        <p className="break-words font-serif-display text-[15px] leading-[1.35] text-[#4E0E1A] mt-0.5">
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
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
