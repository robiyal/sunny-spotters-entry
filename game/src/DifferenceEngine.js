// DifferenceEngine — the rules of finding.
// A click in either panel is tested against the level's difference set;
// a hit marks that difference found, a miss costs a heart. The engine
// also answers what remains, so the HUD counter can never drift from
// the rings on the picture.

export class DifferenceEngine {
  constructor(level) {
    this.level = level;
    this.found = new Set();
    this.misses = 0;
  }

  get total() { return this.level.diffs.length; }
  get foundCount() { return this.found.size; }
  get remaining() { return this.total - this.found.size; }
  get complete() { return this.remaining === 0; }

  altSet() {
    return new Set(this.level.diffs.map((d) => d.id));
  }

  test(x, y) {
    let best = null;
    let bestDist = Infinity;
    for (const d of this.level.diffs) {
      if (this.found.has(d.id)) continue;
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
    }
    if (best) {
      this.found.add(best.id);
      return { hit: true, diff: best };
    }
    this.misses += 1;
    return { hit: false, diff: null };
  }

  nextUnfound() {
    return this.level.diffs.find((d) => !this.found.has(d.id)) || null;
  }

  markFound(ids) {
    for (const id of ids) this.found.add(id);
  }
}
