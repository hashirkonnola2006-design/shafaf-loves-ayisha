import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';
import { BreakpointImage } from '../common/BreakpointImage';
import { rsvpService } from '../../services/wishesService';

/**
 * Screen 9: RSVP selection ("Yes, I will be there" / "Sorry, I can't attend").
 * Mobile & Tablet (<1024px): preserved vertical/folio layout.
 * Desktop (1024px+): full-bleed stationery spread matching reference
 * (gold-flanked R S V P eyebrow, upright+italic question headline, sleek pills,
 * lush bottom-left gypsophila branch, and soft sunlit leaf shadows top-right).
 */
export function Rsvp() {
  const prefersReducedMotion = useReducedMotion();
  const { screens, templateMode } = INVITATION_CONFIG;
  const [receipt, setReceipt] = useState(() => rsvpService.get());
  const [name, setName] = useState(receipt?.name || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const inFlight = useRef(false);
  const choice = receipt?.status;

  const handleSelect = async (status) => {
    if (inFlight.current) return;
    const guest = name.trim();
    if (!guest) {
      setError('Enter your name before choosing a response.');
      return;
    }
    inFlight.current = true;
    setSaving(true);
    setError('');
    try {
      setReceipt(await rsvpService.set(status, guest));
    } catch (err) {
      setError(err.message);
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  };

  const nameField = (
    <label className="mt-6 block w-full max-w-[305px] text-left text-[#4E0E1A]">
      <span className="block text-[16px]">Your name <span className="text-[14px]">{templateMode ? " (demo only)" : " (visible only to the hosts)"}</span></span>
      <input
        autoComplete="name"
        maxLength={80}
        value={name}
        disabled={saving}
        onChange={(event) => { setName(event.target.value); setError(''); }}
        className="mt-1 min-h-[44px] w-full rounded-lg border border-[#52141E]/45 bg-[#FAF4EF]/35 px-3 text-[16px] outline-none focus:border-[#52141E] focus:ring-1 focus:ring-[#52141E]"
      />
    </label>
  );

  const anotherGuest = choice && !saving && !error && (
    <button type="button"
      onClick={() => {
        rsvpService.startAnother();
        setReceipt(null);
        setName('');
      }}
      className="mt-3 min-h-[34px] text-[15px] text-[#4E0E1A] underline underline-offset-2"
    >
      RSVP for another guest
    </button>
  );

  const submissionState = (saving || error) && (
    <p className="mt-3 text-[16px] text-[#4E0E1A]" role={error ? 'alert' : 'status'}>
      {error || (templateMode ? 'Previewing your RSVP...' : 'Sending your RSVP...')}
    </p>
  );

  const isYes = choice === 'yes';
  const isNo = choice === 'no';

  const [questionLine1, questionLine2] = screens.rsvp.question.split('\n');

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[122px] md:justify-center md:pt-0 bg-transparent overflow-x-clip overflow-y-visible select-none px-6 md:px-14">

      {/* ======================================================================= */}
      {/* MOBILE & TABLET (<1024px) LAYOUT — Unchanged                           */}
      {/* ======================================================================= */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="lg:hidden relative z-10 flex flex-col items-center text-center w-full md:max-w-[640px]"
      >
        <h2 className="font-serif-display text-[42px] md:text-[56px] font-medium tracking-[0.22em] pl-[0.22em] text-[#4E0E1A] leading-none">
          {screens.rsvp.title}
        </h2>

        <p className="mt-6 md:mt-7 font-serif-display italic font-medium text-[23.5px] md:text-[29px] leading-[1.35] text-[#4E0E1A] whitespace-pre-line">
          {screens.rsvp.question}
        </p>

        {nameField}
        <div className="mt-4 w-full max-w-[305px] md:max-w-[540px] flex flex-col md:flex-row gap-4 md:gap-5">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSelect('yes')}
            aria-pressed={isYes}
            className={`w-full py-3 px-6 rounded-full font-serif-display text-[18.5px] tracking-[0.02em] inline-flex items-center justify-center gap-3 transition-all disabled:opacity-65 active:scale-[0.98] ${
              isYes
                ? 'bg-[#52141E] text-[#F3E9E0] ring-2 ring-[#C9A97E] ring-offset-2 ring-offset-[#EFE4DA] shadow-[0_8px_18px_rgba(63,11,22,0.28)]'
                : 'bg-[#52141E] hover:bg-[#661826] text-[#F3E9E0] shadow-[0_6px_14px_rgba(63,11,22,0.18)]'
            }`}
          >
            <Check className="w-[18px] h-[18px] stroke-[2]" />
            <span>{screens.rsvp.yesLabel}</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSelect('no')}
            aria-pressed={isNo}
            className={`w-full py-3 px-6 rounded-full font-serif-display text-[18.5px] tracking-[0.02em] inline-flex items-center justify-center gap-2.5 transition-all disabled:opacity-65 active:scale-[0.98] ${
              isNo
                ? 'bg-[#52141E]/12 border-[1.5px] border-[#52141E] text-[#4E0E1A] ring-2 ring-[#6B1626]/25 ring-offset-2 ring-offset-[#EFE4DA]'
                : 'border-[1.2px] border-[#52141E]/85 bg-[#FAF4EF]/15 hover:bg-[#52141E]/6 text-[#4E0E1A]'
            }`}
          >
            {isNo && <Check className="w-4 h-4 stroke-[2]" />}
            <span>{screens.rsvp.noLabel}</span>
          </button>
        </div>

        {submissionState}
        <AnimatePresence mode="wait">
          {choice && !saving && !error && (
            <motion.p
              key={choice}
              role="status"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 md:mt-6 font-serif-display italic text-[14.5px] md:text-[17px] text-[#4E0E1A]/90 max-w-[260px] md:max-w-[440px]"
            >
              {templateMode ? (isYes ? "Demo: Yes. Nothing was sent." : "Demo: No. Nothing was sent.") : (isYes ? screens.rsvp.yesConfirmation : screens.rsvp.noConfirmation)}
            </motion.p>
          )}
        </AnimatePresence>
        {anotherGuest}
      </motion.div>

      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="lg:hidden absolute -bottom-8 left-[110px] md:left-auto md:-right-8 w-[180px] md:w-[270px] h-[180px] md:h-[270px] object-contain opacity-45 md:opacity-85 md:scale-x-[-1] sepia-[0.45] md:sepia-[0.42] brightness-[0.9] blur-[2px] md:blur-none rotate-[12deg] md:rotate-0 pointer-events-none"
      />

      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="lg:hidden absolute -bottom-6 -left-8 w-[290px] md:w-[320px] h-[290px] md:h-[320px] object-contain opacity-95 sepia-[0.42] brightness-[0.94] contrast-[1.06] pointer-events-none"
      />

      {/* ======================================================================= */}
      {/* DESKTOP (1024px+) EDITORIAL RSVP SPREAD — Matches Reference Design     */}
      {/* ======================================================================= */}

      {/* Upper-Right Soft Dappled Window Leaf Sunlight Shadows */}
      <svg
        viewBox="0 0 420 320"
        aria-hidden="true"
        className="hidden lg:block absolute top-0 right-0 w-[clamp(320px,28vw,520px)] h-auto opacity-[0.075] blur-[7px] pointer-events-none z-[4]"
      >
        <path d="M440 -10 C370 50, 310 95, 225 148 C295 110, 355 72, 440 28 Z" fill="#4A251B" />
        <path d="M440 35 C380 88, 325 135, 240 198 C312 152, 368 112, 440 78 Z" fill="#4A251B" />
        <path d="M390 -15 C325 32, 268 72, 188 106 C258 78, 322 44, 390 10 Z" fill="#4A251B" />
        <path d="M440 95 C382 145, 342 182, 290 240 C348 196, 392 158, 440 130 Z" fill="#4A251B" />
      </svg>

      {/* Bottom-Left Lush Crisp Baby's-Breath Branch (true corner, grounded seamlessly on paper) */}
      <BreakpointImage
        media="(min-width: 64rem)"
        src="/assets/rsvp-gypsophila-branch.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute left-[-1.2%] bottom-[-1.5%] w-[clamp(290px,24vw,460px)] h-auto object-contain object-left-bottom opacity-95 sepia-[0.06] brightness-[0.985] pointer-events-none z-[5]"
      />

      {/* Centered Desktop RSVP Block */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex relative z-10 flex-col items-center text-center max-w-[760px] -mt-4"
      >
        {/* Gold-Flanked R S V P Eyebrow */}
        <div className="flex items-center justify-center gap-6">
          <span
            aria-hidden="true"
            className="w-[clamp(56px,5.5vw,92px)] h-[1px] bg-[#b8975a]/55"
          />
          <h2 className="font-caps text-[clamp(15px,1.25vw,20px)] font-normal tracking-[0.38em] pl-[0.38em] text-[#5a0f1e] leading-none">
            {screens.rsvp.title}
          </h2>
          <span
            aria-hidden="true"
            className="w-[clamp(56px,5.5vw,92px)] h-[1px] bg-[#b8975a]/55"
          />
        </div>

        {/* Large Mixed Upright + Italic Headline */}
        <p className="mt-7 font-serif-display font-medium text-[#5a0f1e] leading-[1.12] flex flex-col items-center">
          <span className="text-[clamp(38px,3.6vw,58px)] tracking-[-0.005em]">
            {questionLine1}
          </span>
          {questionLine2 && (
            <span className="italic text-[clamp(42px,4vw,64px)] mt-0.5">
              {questionLine2}
            </span>
          )}
        </p>

        {/* Sleek Side-by-Side Pills */}
        {nameField}
        <div className="mt-4 flex items-center justify-center gap-5">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSelect('yes')}
            aria-pressed={isYes}
            className={`w-[clamp(220px,18vw,280px)] py-3.5 px-7 rounded-full font-serif-display text-[clamp(17px,1.3vw,20px)] tracking-[0.02em] inline-flex items-center justify-center gap-3 transition-all disabled:opacity-65 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5a0f1e] focus-visible:outline-offset-[3px] ${
              isYes
                ? 'bg-[#52141E] text-[#F3E9E0] shadow-[0_8px_20px_rgba(63,11,22,0.26)]'
                : 'bg-[#52141E]/95 hover:bg-[#52141E] text-[#F3E9E0] shadow-[0_6px_16px_rgba(63,11,22,0.18)]'
            }`}
          >
            <Check className="w-[18px] h-[18px] stroke-[2]" />
            <span>{screens.rsvp.yesLabel}</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSelect('no')}
            aria-pressed={isNo}
            className={`w-[clamp(220px,18vw,280px)] py-3.5 px-7 rounded-full font-serif-display text-[clamp(17px,1.3vw,20px)] tracking-[0.02em] inline-flex items-center justify-center gap-2.5 transition-all disabled:opacity-65 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5a0f1e] focus-visible:outline-offset-[3px] ${
              isNo
                ? 'bg-[#52141E]/12 border-[1.4px] border-[#52141E] text-[#4E0E1A]'
                : 'border-[1.2px] border-[#52141E]/80 bg-transparent hover:bg-[#52141E]/[0.06] text-[#4E0E1A]'
            }`}
          >
            {isNo && <Check className="w-4 h-4 stroke-[2]" />}
            <span>{screens.rsvp.noLabel}</span>
          </button>
        </div>

        {/* Italic Confirmation Note */}
        {submissionState}
        <AnimatePresence mode="wait">
          {choice && !saving && !error && (
            <motion.p
              key={choice}
              role="status"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-7 font-serif-display italic text-[clamp(16px,1.3vw,20px)] text-[#5a0f1e]/90 whitespace-nowrap"
            >
              {templateMode ? (isYes ? "Demo: Yes. Nothing was sent." : "Demo: No. Nothing was sent.") : (isYes ? screens.rsvp.yesConfirmation : screens.rsvp.noConfirmation)}
            </motion.p>
          )}
        </AnimatePresence>
        {anotherGuest}
      </motion.div>
    </section>
  );
}
