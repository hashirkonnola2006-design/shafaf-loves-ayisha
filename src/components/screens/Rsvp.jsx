import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { INVITATION_CONFIG } from '../../config';
import { rsvpService } from '../../services/wishesService';
import { CreamPaperBackdrop } from '../common/CreamPaperBackdrop';

/**
 * Screen 9: RSVP selection ("Yes, I will be there" / "Sorry, I can't attend") with large layered gypsophila.
 */
export function Rsvp() {
  const prefersReducedMotion = useReducedMotion();
  const { screens } = INVITATION_CONFIG;
  const [choice, setChoice] = useState(() => rsvpService.get());

  const handleSelect = (status) => {
    setChoice(status);
    rsvpService.set(status);
  };

  const isYes = choice === 'yes';
  const isNo = choice === 'no';

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-start pt-[122px] md:justify-center md:pt-0 bg-cream-paper-fallback overflow-hidden select-none px-6 md:px-14">
      {/* Responsive Cream Cotton Paper Background */}
      <CreamPaperBackdrop />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center w-full md:max-w-[640px] lg:max-w-[720px]"
      >
        <h2 className="font-serif-display text-[42px] md:text-[56px] lg:text-[clamp(56px,4.5vw,72px)] font-medium tracking-[0.22em] pl-[0.22em] text-[#4E0E1A] leading-none">
          {screens.rsvp.title}
        </h2>

        <p className="mt-6 md:mt-7 font-serif-display italic font-medium text-[23.5px] md:text-[29px] lg:text-[clamp(26px,2.1vw,34px)] leading-[1.35] text-[#4E0E1A] whitespace-pre-line">
          {screens.rsvp.question}
        </p>

        {/* RSVP Pill Buttons */}
        <div className="mt-10 md:mt-11 w-full max-w-[305px] md:max-w-[540px] flex flex-col md:flex-row gap-4 md:gap-5">
          <button
            type="button"
            onClick={() => handleSelect('yes')}
            aria-pressed={isYes}
            className={`w-full py-3 px-6 rounded-full font-serif-display text-[18.5px] tracking-[0.02em] inline-flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${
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
            onClick={() => handleSelect('no')}
            aria-pressed={isNo}
            className={`w-full py-3 px-6 rounded-full font-serif-display text-[18.5px] tracking-[0.02em] inline-flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] ${
              isNo
                ? 'bg-[#52141E]/12 border-[1.5px] border-[#52141E] text-[#4E0E1A] ring-2 ring-[#6B1626]/25 ring-offset-2 ring-offset-[#EFE4DA]'
                : 'border-[1.2px] border-[#52141E]/85 bg-[#FAF4EF]/15 hover:bg-[#52141E]/6 text-[#4E0E1A]'
            }`}
          >
            {isNo && <Check className="w-4 h-4 stroke-[2]" />}
            <span>{screens.rsvp.noLabel}</span>
          </button>
        </div>

        {/* Selection confirmation */}
        <AnimatePresence mode="wait">
          {choice && (
            <motion.p
              key={choice}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 md:mt-6 font-serif-display italic text-[14.5px] md:text-[17px] text-[#4E0E1A]/90 max-w-[260px] md:max-w-[440px]"
            >
              {isYes ? screens.rsvp.yesConfirmation : screens.rsvp.noConfirmation}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Secondary soft out-of-focus background sprig (true bottom-right on desktop, ~1.3x scale) */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-8 left-[110px] md:left-auto md:-right-8 w-[180px] md:w-[270px] lg:w-[clamp(300px,22vw,370px)] h-[180px] md:h-[270px] lg:h-auto object-contain opacity-45 md:opacity-85 md:scale-x-[-1] sepia-[0.45] md:sepia-[0.42] brightness-[0.9] blur-[2px] md:blur-none rotate-[12deg] md:rotate-0 pointer-events-none"
      />

      {/* Primary Bottom-left warm Gypsophila branch (true bottom-left on desktop, ~1.3x scale) */}
      <img
        src="/assets/gypsophila-corner-800.webp"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-6 -left-8 w-[290px] md:w-[320px] lg:w-[clamp(330px,25vw,410px)] h-[290px] md:h-[320px] lg:h-auto object-contain opacity-95 sepia-[0.42] brightness-[0.94] contrast-[1.06] pointer-events-none"
      />
    </section>
  );
}
