import { useCallback, useEffect, useRef, useState } from 'react';

interface ScratchCardProps {
  label: string;
  value: string;
  isRevealed: boolean;
  onReveal: () => void;
}

export function ScratchCard({ label, value, isRevealed, onReveal }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const revealedRef = useRef(isRevealed);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCounterRef = useRef(0);
  const [showSpark, setShowSpark] = useState(false);

  useEffect(() => {
    revealedRef.current = isRevealed;
  }, [isRevealed]);

  // Paint DPR-aware champagne-gold foil texture and re-initialize cleanly on resize/orientation change
  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(80, Math.round(rect.width || 120));
    const cssH = Math.max(110, Math.round(rect.height || 168));
    const dpr = Math.min(window.devicePixelRatio || 1, 3);

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const grad = ctx.createLinearGradient(0, 0, cssW, cssH);
    grad.addColorStop(0, '#E8CEA0');
    grad.addColorStop(0.32, '#CFA762');
    grad.addColorStop(0.65, '#E7CC98');
    grad.addColorStop(1, '#BC8F44');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cssW, cssH);

    // Subtle brushed foil micro-striations
    ctx.strokeStyle = 'rgba(255, 248, 226, 0.09)';
    ctx.lineWidth = 1;
    for (let y = 0; y < cssH; y += 3) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(cssW, y + 4);
      ctx.stroke();
    }

    const sheen = ctx.createLinearGradient(0, cssH * 0.15, cssW, cssH * 0.85);
    sheen.addColorStop(0, 'rgba(255,250,235,0)');
    sheen.addColorStop(0.45, 'rgba(255,250,235,0.22)');
    sheen.addColorStop(0.55, 'rgba(255,250,235,0.06)');
    sheen.addColorStop(1, 'rgba(255,250,235,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, cssW, cssH);

    const fontPx = Math.max(13, Math.round(cssW * 0.17));
    ctx.fillStyle = 'rgba(112, 78, 28, 0.6)';
    ctx.font = `italic 600 ${fontPx}px "Cormorant Garamond", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.fillText(label, cssW / 2, cssH * 0.54);
    ctx.font = `${Math.max(10, Math.round(cssW * 0.11))}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText('✦', cssW / 2, cssH * 0.67);
  }, [label]);

  useEffect(() => {
    paintFoil();
    const canvas = canvasRef.current;
    if (!canvas) return;
    let lastW = Math.round(canvas.getBoundingClientRect().width);
    const ro = new ResizeObserver((entries) => {
      const nextW = Math.round(entries[0]?.contentRect.width || 0);
      if (nextW > 0 && Math.abs(nextW - lastW) > 1 && !revealedRef.current) {
        lastW = nextW;
        paintFoil();
      }
    });
    ro.observe(canvas);
    window.addEventListener('orientationchange', paintFoil);
    return () => {
      ro.disconnect();
      window.removeEventListener('orientationchange', paintFoil);
    };
  }, [paintFoil]);

  const checkScratchProgress = useCallback(() => {
    if (revealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;
    const data = ctx.getImageData(0, 0, width, height).data;
    const padX = Math.max(4, Math.floor(width * 0.18));
    const padTop = Math.max(8, Math.floor(height * 0.3));
    const padBot = Math.max(4, Math.floor(height * 0.12));
    const step = Math.max(4, Math.floor(Math.min(width, height) / 48));

    let total = 0;
    let cleared = 0;
    for (let y = padTop; y < height - padBot; y += step) {
      for (let x = padX; x < width - padX; x += step) {
        total++;
        const alpha = data[(y * width + x) * 4 + 3];
        if (alpha < 80) cleared++;
      }
    }

    if (total > 0 && cleared / total >= 0.36) {
      revealedRef.current = true;
      setShowSpark(true);
      onReveal();
      window.setTimeout(() => setShowSpark(false), 850);
    }
  }, [onReveal]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const brush = Math.max(18, rect.width * 0.17);

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brush * 1.9;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, brush, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    lastPointRef.current = { x, y };
    moveCounterRef.current += 1;
    if (moveCounterRef.current % 4 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || revealedRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  const handleKeyboardReveal = () => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setShowSpark(true);
    onReveal();
    window.setTimeout(() => setShowSpark(false), 850);
  };

  return (
    <div className={`mihrab-card ${isRevealed ? 'mihrab-card--revealed' : ''}`}>
      <div className="mihrab-window">
        <div className="mihrab-value-wrap">
          <span className="mihrab-sub-label">{label}</span>
          <span className="mihrab-value">{value}</span>
        </div>

        <canvas
          ref={canvasRef}
          className={`mihrab-scratch-canvas ${isRevealed ? 'mihrab-scratch-canvas--cleared' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={`Scratch off foil to reveal ${label}`}
        />

        {showSpark && (
          <div className="mihrab-spark-burst" aria-hidden="true">
            <img src="/assets/sparkle-1.webp" alt="" className="mihrab-spark mihrab-spark-1" />
            <img src="/assets/sparkle-2.webp" alt="" className="mihrab-spark mihrab-spark-2" />
            <img src="/assets/sparkle-1.webp" alt="" className="mihrab-spark mihrab-spark-3" />
          </div>
        )}
      </div>

      <img
        src="/assets/date-card-ogee-frame.webp"
        alt=""
        aria-hidden="true"
        width={600}
        height={760}
        className="mihrab-frame-overlay"
      />

      {!isRevealed && (
        <button
          type="button"
          className="mihrab-a11y-reveal"
          onClick={handleKeyboardReveal}
          aria-label={`Reveal ${label}: ${value}`}
        >
          Reveal {label}
        </button>
      )}
    </div>
  );
}
