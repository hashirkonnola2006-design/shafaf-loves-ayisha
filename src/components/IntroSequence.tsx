import { useEffect, useRef, useState } from 'react';
import { invitationConfig } from '../config';
import { audioController } from '../utils/audio';
import './IntroSequence.css';

interface IntroSequenceProps {
  onCoverReady: () => void;
  onRevealHero: () => void;
  onFinished: () => void;
}

const SPARKLES = [
  { id: 1, x: '18%', y: '14%', size: 22, delay: 0.2, img: '/assets/sparkle-1.webp' },
  { id: 2, x: '34%', y: '22%', size: 16, delay: 0.9, img: '/assets/sparkle-2.webp' },
  { id: 3, x: '68%', y: '18%', size: 20, delay: 1.5, img: '/assets/sparkle-1.webp' },
  { id: 4, x: '80%', y: '28%', size: 14, delay: 0.5, img: '/assets/sparkle-2.webp' },
  { id: 5, x: '26%', y: '72%', size: 18, delay: 2.1, img: '/assets/sparkle-1.webp' },
  { id: 6, x: '74%', y: '78%', size: 24, delay: 1.8, img: '/assets/sparkle-1.webp' },
  { id: 7, x: '58%', y: '68%', size: 15, delay: 2.6, img: '/assets/sparkle-2.webp' },
  { id: 8, x: '42%', y: '34%', size: 14, delay: 3.1, img: '/assets/sparkle-2.webp' },
];

export function IntroSequence({ onCoverReady, onRevealHero, onFinished }: IntroSequenceProps) {
  const [phase, setPhase] = useState<'cover' | 'playing' | 'exiting'>('cover');
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sunSweepRef = useRef<HTMLDivElement>(null);
  const sealShimmerRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const godRaysRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tlRef = useRef<{ kill: () => void } | null>(null);
  const completedRef = useRef(false);
  const coverNotifiedRef = useRef(false);

  const notifyCoverReady = () => {
    if (coverNotifiedRef.current) return;
    coverNotifiedRef.current = true;
    onCoverReady();
  };

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setPhase('exiting');
    onRevealHero();
    window.setTimeout(() => {
      onFinished();
    }, 1050);
  };

  const handleSkip = () => {
    tlRef.current?.kill();
    audioController.unlock();
    notifyCoverReady();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    finishIntro();
  };

  const handleTapOpen = () => {
    if (phase !== 'cover') return;
    warmPeelAssets();
    audioController.unlock();
    notifyCoverReady();
    setPhase('playing');
  };

  // Warm up active viewport peel assets only when user shows intent or opens envelope
  const warmedRef = useRef(false);
  const warmPeelAssets = () => {
    if (warmedRef.current) return;
    warmedRef.current = true;
    const isDesktop =
      typeof window !== 'undefined' && window.matchMedia('(min-width: 1025px)').matches;
    const urls = isDesktop
      ? [
          '/assets/envelope-desktop-body.webp',
          '/assets/envelope-desktop-top-flap.webp',
          '/assets/envelope-desktop-inner-foil.webp',
        ]
      : [
          '/assets/envelope-body.webp',
          '/assets/envelope-top-flap.webp',
          '/assets/envelope-inner-foil.webp',
        ];
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  };

  useEffect(() => {
    if (phase !== 'playing') return;

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (invitationConfig.introVideoUrl && videoRef.current) {
      videoRef.current.play().catch(() => {
        finishIntro();
      });
      return;
    }

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    import('gsap').then(({ default: gsap }) => {
      if (cancelled || !rootRef.current) return;

      if (prefersReduced) {
        ctx = gsap.context(() => {
          gsap.to(bloomRef.current, {
            opacity: 1,
            duration: 0.45,
            ease: 'power2.out',
            onComplete: finishIntro,
          });
        }, rootRef);
        return;
      }

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: finishIntro,
        });
        tlRef.current = tl;

        // 0 - 8s slow locked macro push-in (1.0 -> 1.035)
        tl.to(stageRef.current, { scale: 1.035, duration: 7.4, ease: 'sine.inOut' }, 0);

        // 0 - 2s: soft sunlight enters from upper left + first sparkles glimmer
        tl.to(sunSweepRef.current, { opacity: 0.72, x: '18%', y: '14%', duration: 4.5, ease: 'sine.inOut' }, 0.2);

        tl.to(
          '.intro-sparkle',
          {
            opacity: 0.92,
            scale: 1.18,
            duration: 1.4,
            stagger: { each: 0.28, yoyo: true, repeat: 2 },
            ease: 'sine.inOut',
          },
          0.35
        );

        // 2 - 5s: monogram shimmer glides across the wax seal
        tl.fromTo(
          sealShimmerRef.current,
          { opacity: 0, xPercent: -90 },
          { opacity: 0.9, xPercent: 110, duration: 2.2, ease: 'power1.inOut' },
          2.3
        );

        // 5 - 6s: golden light thread emerges along X seams beneath wax seal, then dissolves as rays spill out
        tl.to(seamGlowRef.current, { opacity: 1, scale: 1.02, duration: 0.95, ease: 'power2.inOut' }, 4.9);
        tl.to(seamGlowRef.current, { opacity: 0, duration: 0.65, ease: 'power2.out' }, 6.05);

        // 6 - 7.7s: wax seal splits cleanly; top flap peels smoothly upward in 3D + god rays + flare
        tl.to(flapRef.current, { rotateX: 158, duration: 1.75, ease: 'power2.inOut' }, 5.85);
        tl.to(godRaysRef.current, { opacity: 0.95, scale: 1.14, duration: 1.4, ease: 'power2.out' }, 6.0);
        tl.to(flareRef.current, { opacity: 0.9, scaleX: 1.35, duration: 1.15, ease: 'power2.out' }, 6.25);

        // 7.1 - 8.0s: radiant golden-white film bloom fills frame
        tl.to(bloomRef.current, { opacity: 1, duration: 0.95, ease: 'power2.in' }, 7.0);
      }, rootRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  return (
    <div
      ref={rootRef}
      className={`intro-overlay ${phase === 'exiting' ? 'intro-overlay--exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation envelope"
    >
      {invitationConfig.introVideoUrl ? (
        <div className="intro-video-wrap">
          <video
            ref={videoRef}
            className="intro-video"
            src={invitationConfig.introVideoUrl}
            poster="/assets/intro-poster.webp"
            muted
            playsInline
            preload="auto"
            onEnded={finishIntro}
          />
          <img
            src="/assets/intro-last-frame.webp"
            alt=""
            aria-hidden="true"
            width={1080}
            height={2400}
            className="intro-layer-img intro-last-frame"
          />
          {phase === 'cover' && (
            <button
              type="button"
              className="intro-cover-hit"
              onClick={handleTapOpen}
              aria-label="Tap to open Nikkah invitation"
            >
              <span className="intro-tap-hint">
                <span className="intro-tap-ring" aria-hidden="true" />
                <span>Tap to open</span>
              </span>
            </button>
          )}
        </div>
      ) : (
        <div ref={stageRef} className="intro-stage">
          {phase !== 'cover' && (
            <>
              <picture className="intro-picture">
                <source media="(min-width: 1025px)" srcSet="/assets/envelope-desktop-body.webp" />
                <img
                  src="/assets/envelope-body.webp"
                  alt="Ivory cotton-paper wedding invitation envelope"
                  width={1080}
                  height={2400}
                  className="intro-layer-img"
                  decoding="async"
                />
              </picture>

              <div ref={seamGlowRef} className="intro-seam-glow" aria-hidden="true" />
              <div ref={godRaysRef} className="intro-god-rays" aria-hidden="true" />
              <div ref={flareRef} className="intro-anamorphic-flare" aria-hidden="true" />

              <div className="intro-flap-perspective">
                <div ref={flapRef} className="intro-flap-card">
                  <picture className="intro-picture">
                    <source media="(min-width: 1025px)" srcSet="/assets/envelope-desktop-top-flap.webp" />
                    <img
                      src="/assets/envelope-top-flap.webp"
                      alt=""
                      aria-hidden="true"
                      width={1080}
                      height={2400}
                      className="intro-flap-front"
                      decoding="async"
                    />
                  </picture>
                  <picture className="intro-picture">
                    <source media="(min-width: 1025px)" srcSet="/assets/envelope-desktop-inner-foil.webp" />
                    <img
                      src="/assets/envelope-inner-foil.webp"
                      alt=""
                      aria-hidden="true"
                      width={1080}
                      height={2400}
                      className="intro-flap-back"
                      decoding="async"
                    />
                  </picture>
                </div>
              </div>

              <div ref={sunSweepRef} className="intro-sun-sweep" aria-hidden="true" />

              <div className="intro-seal-shimmer-clip" aria-hidden="true">
                <div ref={sealShimmerRef} className="intro-seal-shimmer" />
              </div>

              <div className="intro-sparkles-layer" aria-hidden="true">
                {SPARKLES.map((sp) => (
                  <img
                    key={sp.id}
                    src={sp.img}
                    alt=""
                    width={96}
                    height={96}
                    className="intro-sparkle"
                    style={{
                      left: sp.x,
                      top: sp.y,
                      width: sp.size,
                      height: sp.size,
                      animationDelay: `${sp.delay}s`,
                    }}
                  />
                ))}
              </div>

              <div ref={bloomRef} className="intro-bloom" aria-hidden="true">
                <img
                  src="/assets/intro-last-frame.webp"
                  alt=""
                  width={1080}
                  height={2400}
                  className="intro-layer-img"
                  decoding="async"
                />
              </div>
            </>
          )}

          {phase === 'cover' && (
            <picture className="intro-picture intro-picture--cover">
              <source media="(min-width: 1025px)" srcSet="/assets/envelope-desktop-cover.webp" />
              <img
                src="/assets/envelope-cover.webp"
                alt="Ivory cotton-paper envelope sealed with S & A gold wax seal"
                width={1080}
                height={2400}
                className="intro-layer-img intro-cover-still"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          )}

          {phase === 'cover' && (
            <button
              type="button"
              className="intro-cover-hit"
              onClick={handleTapOpen}
              onPointerEnter={warmPeelAssets}
              onTouchStart={warmPeelAssets}
              aria-label="Tap to open Nikkah invitation"
            >
              <span className="intro-tap-hint">
                <span className="intro-tap-ring" aria-hidden="true" />
                <span>Tap to open</span>
              </span>
            </button>
          )}
        </div>
      )}

      <button
        type="button"
        className="intro-skip-btn"
        onClick={handleSkip}
        aria-label="Skip opening animation"
      >
        Skip
      </button>
    </div>
  );
}
