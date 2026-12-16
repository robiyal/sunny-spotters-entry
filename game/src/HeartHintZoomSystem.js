// HeartHintZoomSystem — the kindness mechanics.
// Three hearts forgive misses, the hint button pulses the next unfound
// difference, and the zoom loupe magnifies whatever the pointer rests
// on. Gentle pressure, never punishment: hearts refill every level.

export class HeartHintZoomSystem {
  constructor() {
    this.hearts = 3;
    this.hintsUsed = 0;
    this.hintTarget = null;
    this.hintUntil = 0;
    this.zoomOn = true;
    this.loupe = { x: 980, y: 360 };
  }

  resetLevel() {
    this.hearts = 3;
    this.hintTarget = null;
    this.hintUntil = 0;
  }

  loseHeart() {
    this.hearts = Math.max(0, this.hearts - 1);
    return this.hearts;
  }

  askHint(diff, now) {
    if (!diff) return false;
    this.hintTarget = diff;
    this.hintUntil = now + 2200;
    this.hintsUsed += 1;
    return true;
  }

  hintActive(now) {
    return this.hintTarget && now < this.hintUntil ? this.hintTarget : null;
  }

  toggleZoom() {
    this.zoomOn = !this.zoomOn;
    return this.zoomOn;
  }
}
