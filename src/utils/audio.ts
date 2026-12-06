/**
 * Zero-dependency Web Audio procedural sound & warm birthday melody engine.
 * Safe in WeChat mobile browser (lazily unlocks on first touch/click).
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  setEnabled(on: boolean): void {
    this.enabled = on;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  unlock(): void {
    if (!this.enabled) return;
    this.ensureContext();
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  playTone(
    freq: number,
    duration = 0.14,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.03);
    } catch {
      // Ignore autoplay errors on locked devices
    }
  }

  playBottleShake(step: number): void {
    const base = 340 + step * 34;
    this.playTone(base, 0.08, 'sine', 0.06, 0);
    this.playTone(base * 1.25, 0.06, 'triangle', 0.04, 0.04);
  }

  playPat(step: number): void {
    const scale = [392, 440, 493.88, 523.25, 587.33];
    const f = scale[Math.min(step - 1, scale.length - 1)] ?? 440;
    this.playTone(f, 0.16, 'sine', 0.075, 0);
  }

  playPackItem(count: number): void {
    const base = 480 + count * 90;
    this.playTone(base, 0.1, 'triangle', 0.07, 0);
    this.playTone(base * 1.25, 0.12, 'sine', 0.055, 0.07);
  }

  playBagLatch(): void {
    this.playTone(620, 0.07, 'triangle', 0.07, 0);
    this.playTone(880, 0.2, 'triangle', 0.08, 0.08);
  }

  playBreathStart(): void {
    this.playTone(261.63, 0.35, 'sine', 0.055, 0);
    this.playTone(329.63, 0.35, 'sine', 0.04, 0.08);
  }

  playCandleIgnite(pitch: number): void {
    this.playTone(pitch, 0.16, 'triangle', 0.08, 0);
    this.playTone(pitch * 1.5, 0.22, 'sine', 0.045, 0.05);
  }

  playStageClear(): void {
    this.playTone(523.25, 0.14, 'triangle', 0.07, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.07, 0.1);
    this.playTone(783.99, 0.24, 'triangle', 0.08, 0.2);
  }

  /** Warm music-box style "Happy Birthday" phrase */
  playBirthdayMelody(): void {
    const melody: Array<[number, number, number]> = [
      // Happy birthday to you (C5 C5 D5 C5 F5 E5)
      [523.25, 0.22, 0.0],
      [523.25, 0.2, 0.24],
      [587.33, 0.42, 0.48],
      [523.25, 0.42, 0.94],
      [698.46, 0.42, 1.4],
      [659.25, 0.72, 1.86],
      // Second phrase (C5 C5 D5 C5 G5 F5)
      [523.25, 0.22, 2.72],
      [523.25, 0.2, 2.96],
      [587.33, 0.42, 3.2],
      [523.25, 0.42, 3.66],
      [783.99, 0.42, 4.12],
      [698.46, 0.85, 4.58],
    ];
    // Warm soft accompaniment bass notes
    const bass: Array<[number, number, number]> = [
      [261.63, 0.85, 0.48],
      [220.0, 0.85, 1.4],
      [261.63, 0.85, 3.2],
      [349.23, 0.95, 4.58],
    ];
    melody.forEach(([freq, dur, delay]) => {
      this.playTone(freq, dur, 'triangle', 0.085, delay);
      this.playTone(freq * 2, dur * 0.55, 'sine', 0.022, delay);
    });
    bass.forEach(([freq, dur, delay]) => {
      this.playTone(freq, dur, 'sine', 0.04, delay);
    });
  }
}

export const soundEngine = new SoundEngine();
