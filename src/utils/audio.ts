/**
 * Audio controller: muted/off by default until the user activates sound.
 * Unlocks AudioContext on the initial envelope tap so playback starts smoothly if toggled on.
 * Supports an external audioFile URL from config.ts or falls back to a warm, clearly audible
 * built-in Web Audio instrumental (soft string pad + flowing Hijaz/D-major plucked melody).
 */
class InvitationAudioController {
  private ctx: AudioContext | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private masterGain: GainNode | null = null;
  private ambientNodes: AudioNode[] = [];
  private melodyTimer: number | null = null;
  private isPlaying = false;
  private sourceUrl = '';

  public configure(audioFile?: string) {
    this.sourceUrl = audioFile?.trim() || '';
    if (this.sourceUrl && !this.audioEl) {
      const el = new Audio(this.sourceUrl);
      el.loop = true;
      el.preload = 'none';
      el.volume = 0.85;
      this.audioEl = el;
    }
  }

  /** Call inside a user gesture handler (e.g., envelope tap) to satisfy mobile autoplay policies. */
  public unlock() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public async setMuted(muted: boolean): Promise<boolean> {
    if (muted) {
      this.stop();
      return false;
    }
    this.unlock();
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Ignore resume rejection if not triggered by gesture
      }
    }

    if (this.sourceUrl && this.audioEl) {
      try {
        this.audioEl.volume = 0.85;
        await this.audioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        // Fall through to synthesized instrumental if audio file fails to play
      }
    }

    this.isPlaying = true;
    this.startAmbientPad();
    return true;
  }

  public getIsPlaying() {
    return this.isPlaying;
  }

  private startAmbientPad() {
    if (!this.ctx) return;
    this.stopAmbientNodes();

    const now = this.ctx.currentTime;
    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, now);
    compressor.knee.setValueAtTime(18, now);
    compressor.ratio.setValueAtTime(3.2, now);
    compressor.attack.setValueAtTime(0.01, now);
    compressor.release.setValueAtTime(0.25, now);

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(0.46, now + 0.85);
    master.connect(compressor);
    compressor.connect(this.ctx.destination);
    this.masterGain = master;
    this.ambientNodes.push(compressor);

    // Rich warm D-major / Hijaz sustained chord pad (D3, A3, D4, F#4)
    const padVoices = [
      { freq: 146.83, type: 'triangle' as OscillatorType, gain: 0.32 },
      { freq: 220.0, type: 'triangle' as OscillatorType, gain: 0.24 },
      { freq: 293.66, type: 'sine' as OscillatorType, gain: 0.28 },
      { freq: 369.99, type: 'sine' as OscillatorType, gain: 0.16 },
    ];
    padVoices.forEach((v) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const oscGain = this.ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1450, now);
      oscGain.gain.setValueAtTime(v.gain, now);
      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(this.masterGain);
      osc.start(now);
      this.ambientNodes.push(osc, filter, oscGain);
    });

    // Expressive flowing plucked oud / harp-style melody motif
    const melody = [
      587.33, // D5
      659.25, // E5
      739.99, // F#5
      880.0,  // A5
      739.99, // F#5
      659.25, // E5
      587.33, // D5
      440.0,  // A4
      493.88, // B4
      587.33, // D5
      739.99, // F#5
      659.25, // E5
      587.33, // D5
      440.0,  // A4
    ];
    let step = 0;

    const playNote = () => {
      if (!this.ctx || !this.masterGain || !this.isPlaying) return;
      const t = this.ctx.currentTime;
      const freq = melody[step % melody.length];
      step += 1;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const bodyFilter = this.ctx.createBiquadFilter();
      const noteGain = this.ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, t);

      // Gentle octave-down warmth
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 0.5, t);

      bodyFilter.type = 'lowpass';
      bodyFilter.frequency.setValueAtTime(2400, t);
      bodyFilter.frequency.exponentialRampToValueAtTime(750, t + 1.8);

      noteGain.gain.setValueAtTime(0.001, t);
      noteGain.gain.exponentialRampToValueAtTime(0.42, t + 0.035);
      noteGain.gain.exponentialRampToValueAtTime(0.14, t + 0.55);
      noteGain.gain.exponentialRampToValueAtTime(0.0005, t + 2.4);

      osc1.connect(bodyFilter);
      osc2.connect(bodyFilter);
      bodyFilter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 2.45);
      osc2.stop(t + 2.45);
    };

    playNote();
    this.melodyTimer = window.setInterval(playNote, 950);
  }

  private stopAmbientNodes() {
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      } catch {
        // Ignore fade-out errors
      }
    }
    const nodes = this.ambientNodes;
    this.ambientNodes = [];
    window.setTimeout(() => {
      nodes.forEach((n) => {
        try {
          if ('stop' in n && typeof (n as OscillatorNode).stop === 'function') {
            (n as OscillatorNode).stop();
          }
          n.disconnect();
        } catch {
          // Ignore already stopped
        }
      });
    }, 400);
  }

  public stop() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.stopAmbientNodes();
  }
}

export const audioController = new InvitationAudioController();
