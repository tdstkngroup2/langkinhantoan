/**
 * Gentle procedural Web Audio chimes (no external audio files needed, works offline on GitHub Pages).
 * Respects user mute preference cleanly.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  setEnabled(value: boolean) {
    this.enabled = value;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.06, delay = 0) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTap() {
    this.tone(540, 0.07, 'triangle', 0.04);
  }

  playClue() {
    this.tone(660, 0.09, 'sine', 0.05, 0);
    this.tone(880, 0.14, 'sine', 0.05, 0.07);
  }

  playSafe() {
    this.tone(523.25, 0.12, 'triangle', 0.06, 0);
    this.tone(659.25, 0.12, 'triangle', 0.06, 0.08);
    this.tone(783.99, 0.22, 'triangle', 0.07, 0.16);
  }

  playWarn() {
    this.tone(330, 0.14, 'sine', 0.05, 0);
    this.tone(277.18, 0.2, 'sine', 0.05, 0.11);
  }
}

export const soundEngine = new SoundEngine();
