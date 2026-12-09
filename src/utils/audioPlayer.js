/**
 * Lightweight ambient background audio controller.
 * Uses an HTMLAudioElement if a custom audio src is provided in config,
 * or synthesizes a warm, whisper-soft harmonic pad via Web Audio API.
 */
class AmbientAudioPlayer {
  constructor() {
    this.ctx = null;
    this.gainNode = null;
    this.oscillators = [];
    this.audioEl = null;
    this.isPlaying = false;
  }

  start(src) {
    if (this.isPlaying) return;
    if (src) {
      if (!this.audioEl) {
        this.audioEl = new Audio(src);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.25;
      }
      this.audioEl.play().catch(() => {});
      this.isPlaying = true;
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.gainNode.gain.exponentialRampToValueAtTime(
        0.028,
        this.ctx.currentTime + 1.5
      );
      this.gainNode.connect(this.ctx.destination);

      // Gentle D-minor / warm modal drone frequencies
      const freqs = [146.83, 220.0, 293.66, 349.23];
      this.oscillators = freqs.map((f, idx) => {
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, this.ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.45 : 0.18, this.ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(this.gainNode);
        osc.start();
        return osc;
      });
      this.isPlaying = true;
    } catch {
      // Ignore if audio context blocked
    }
  }

  stop() {
    if (!this.isPlaying) return;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.ctx && this.gainNode) {
      try {
        const now = this.ctx.currentTime;
        this.gainNode.gain.setValueAtTime(
          Math.max(this.gainNode.gain.value, 0.0001),
          now
        );
        this.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
        setTimeout(() => {
          this.oscillators.forEach((o) => {
            try {
              o.stop();
            } catch {
              // ignore
            }
          });
          this.oscillators = [];
          this.ctx?.close().catch(() => {});
          this.ctx = null;
        }, 450);
      } catch {
        // ignore
      }
    }
    this.isPlaying = false;
  }
}

export const ambientAudio = new AmbientAudioPlayer();
