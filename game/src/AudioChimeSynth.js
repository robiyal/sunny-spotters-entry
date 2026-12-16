// AudioChimeSynth — tiny synthesized feedback, no audio files.
// A bright two-note chime for a find, a soft low thud for a miss, and a
// little arpeggio when a level is complete. Sound starts on first input.

export class AudioChimeSynth {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx && typeof window !== 'undefined' && window.AudioContext) {
      this.ctx = new window.AudioContext();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  tone(freq, at, dur, type = 'sine', gain = 0.12) {
    if (this.muted || !this.ensure()) return;
    const t = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(amp).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  found() { this.tone(880, 0, 0.16); this.tone(1318, 0.09, 0.22); }
  miss() { this.tone(196, 0, 0.2, 'triangle', 0.1); }
  hint() { this.tone(1174, 0, 0.14); }
  levelDone() { [659, 880, 1046, 1318].forEach((f, i) => this.tone(f, i * 0.11, 0.26)); }
  toggleMute() { this.muted = !this.muted; return this.muted; }
}
