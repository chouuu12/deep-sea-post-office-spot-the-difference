// Tiny WebAudio post-room sounds: chimes, a soft wrong-note, bubble ambience.
// Nothing loads from the network; every tone is synthesised on the spot.

export class PostAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.ambientTimer = 0;
  }

  wake() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  tone(freq, dur = 0.18, type = 'sine', gain = 0.12, when = 0, slideTo = null) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + when;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  click() { this.tone(660, 0.07, 'triangle', 0.06); }
  found(streak = 0) {
    const base = 523 * Math.pow(2, Math.min(streak, 6) / 12);
    this.tone(base, 0.22, 'sine', 0.14);
    this.tone(base * 1.25, 0.26, 'sine', 0.12, 0.07);
    this.tone(base * 1.5, 0.34, 'triangle', 0.1, 0.14);
  }
  wrong() { this.tone(196, 0.28, 'sine', 0.1, 0, 147); }
  hint() { this.tone(880, 0.3, 'sine', 0.08, 0, 1320); }
  stamp() { // the satisfying thump of the office date-stamp
    this.tone(120, 0.16, 'sine', 0.22, 0, 55);
    this.tone(740, 0.1, 'triangle', 0.05, 0.02);
  }
  fanfare() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.42, 'triangle', 0.13, i * 0.13));
    this.tone(1319, 0.7, 'sine', 0.12, 0.55);
  }

  // Occasional rising bubbles while playing; call once per frame.
  ambience(dt, active) {
    if (!this.ctx || this.muted || !active) return;
    this.ambientTimer -= dt;
    if (this.ambientTimer <= 0) {
      this.ambientTimer = 1.6 + Math.random() * 2.8;
      const f = 300 + Math.random() * 500;
      this.tone(f, 0.22, 'sine', 0.018, 0, f * 1.9);
    }
  }
}
