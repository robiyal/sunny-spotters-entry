// LevelDirector — frame composition and game state.
// Four bright levels (kitchen, market, harbor, garden), each staged as
// two clipped panels with a clean divider. The HUD shows hearts, the
// found counter and how many differences remain; rings on the right
// panel always number exactly the FOUND count. The zoom loupe
// magnifies the finished frame wherever the pointer rests.

import { LEVELS, PANEL_W, PANEL_H } from './SceneCatalog.js';
import { DifferenceEngine } from './DifferenceEngine.js';
import { HeartHintZoomSystem } from './HeartHintZoomSystem.js';
import { AudioChimeSynth } from './AudioChimeSynth.js';
import { INK, inked, blob, box, label, strokeLine } from './SketchKit.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
const PANEL_Y = 92;
const LEFT_X = 18;
const RIGHT_X = 662;

const SHOT_PRESETS = {
  1: { level: 0, found: 3, hearts: 3, loupe: [920, 585], note: 'Three found — five to go!' },
  2: { level: 1, found: 4, hearts: 3, loupe: [975, 595], note: 'Four spotted, six hiding.' },
  3: { level: 2, found: 5, hearts: 2, loupe: [1000, 300], note: 'One heart spent — keep looking.' },
  4: { level: 3, found: 6, hearts: 3, loupe: [775, 520], note: 'Six found, five still hiding.' },
};

export class LevelDirector {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.off = document.createElement('canvas');
    this.off.width = VIEW_W;
    this.off.height = VIEW_H;
    this.kindness = new HeartHintZoomSystem();
    this.audio = new AudioChimeSynth();
    this.levelIndex = 0;
    this.message = 'Click a difference in either picture!';
    this.lastMiss = null;
    this.finished = false;
    this.loadLevel(0);
    const params = new URLSearchParams(location.search);
    const shot = SHOT_PRESETS[params.get('shot')];
    if (shot) this.applyShot(shot);
  }

  loadLevel(index) {
    this.levelIndex = index;
    this.level = LEVELS[index];
    this.engine = new DifferenceEngine(this.level);
    this.kindness.resetLevel();
    this.lastMiss = null;
    this.finished = false;
  }

  applyShot(shot) {
    this.loadLevel(shot.level);
    this.engine.markFound(this.level.diffs.slice(0, shot.found).map((d) => d.id));
    this.kindness.hearts = shot.hearts;
    this.kindness.loupe = { x: shot.loupe[0], y: shot.loupe[1] };
    this.message = shot.note;
  }

  panelAt(x, y) {
    if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return null;
    if (x >= LEFT_X && x <= LEFT_X + PANEL_W) return { side: 'L', x: x - LEFT_X, y: y - PANEL_Y };
    if (x >= RIGHT_X && x <= RIGHT_X + PANEL_W) return { side: 'R', x: x - RIGHT_X, y: y - PANEL_Y };
    return null;
  }

  buttons() {
    return [
      { id: 'hint', text: 'HINT', x: 872, y: 660, w: 104, h: 44, color: '#ffd23e' },
      { id: 'zoom', text: this.kindness.zoomOn ? 'ZOOM ON' : 'ZOOM OFF', x: 988, y: 660, w: 118, h: 44, color: '#7ac9e2' },
      { id: 'sound', text: this.audio.muted ? 'SOUND OFF' : 'SOUND', x: 1118, y: 660, w: 104, h: 44, color: '#f2a0b5' },
      { id: 'restart', text: 'RESTART', x: 736, y: 660, w: 124, h: 44, color: '#a8dd8a' },
    ];
  }

  handleClick(x, y, now) {
    for (const b of this.buttons()) {
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        this.pressButton(b.id, now);
        return b.id;
      }
    }
    const panel = this.panelAt(x, y);
    if (!panel || this.finished) return null;
    const result = this.engine.test(panel.x, panel.y);
    if (result.hit) {
      this.audio.found();
      this.message = 'Found ' + result.diff.label + '! ' + this.engine.remaining + ' to go.';
      if (this.engine.complete) this.completeLevel();
    } else {
      this.audio.miss();
      this.kindness.loseHeart();
      this.lastMiss = { x, y, at: now };
      this.message = this.kindness.hearts > 0
        ? 'Not there — ' + this.kindness.hearts + ' hearts left.'
        : 'Out of hearts! Try the level again.';
      if (this.kindness.hearts === 0) this.loadLevel(this.levelIndex);
    }
    return result.hit ? 'found' : 'miss';
  }

  pressButton(id, now) {
    if (id === 'hint') {
      if (this.kindness.askHint(this.engine.nextUnfound(), now)) {
        this.audio.hint();
        this.message = 'Hint: look for ' + this.kindness.hintTarget.label + '.';
      }
    } else if (id === 'zoom') {
      this.kindness.toggleZoom();
    } else if (id === 'sound') {
      this.audio.toggleMute();
    } else if (id === 'restart') {
      this.loadLevel(this.levelIndex);
      this.message = 'Fresh eyes! Click a difference in either picture.';
    }
  }

  completeLevel() {
    this.audio.levelDone();
    if (this.levelIndex < LEVELS.length - 1) {
      const next = this.levelIndex + 1;
      this.loadLevel(next);
      this.message = 'Level complete! Welcome to ' + this.level.name + '.';
    } else {
      this.finished = true;
      this.message = 'You spotted them all — sunny champion!';
    }
  }

  heartShape(ctx, x, y, s, filled) {
    const p = new Path2D();
    p.moveTo(x, y + 14 * s);
    p.bezierCurveTo(x - 22 * s, y - 4 * s, x - 12 * s, y - 20 * s, x, y - 8 * s);
    p.bezierCurveTo(x + 12 * s, y - 20 * s, x + 22 * s, y - 4 * s, x, y + 14 * s);
    p.closePath();
    inked(ctx, p, filled ? '#e2543e' : '#e8dcc8', 2.8);
    if (filled) {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.ellipse(x - 7 * s, y - 8 * s, 4 * s, 6 * s, -0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  stagePanel(ctx, x, alt) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 18);
    ctx.clip();
    ctx.translate(x, PANEL_Y);
    this.level.stage(ctx, alt);
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 18);
    ctx.stroke();
  }

  render(now) {
    const ctx = this.off.getContext('2d');
    ctx.fillStyle = '#fff3d6';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.fillStyle = 'rgba(242,160,61,0.16)';
    for (let i = 0; i < 26; i++) {
      ctx.beginPath();
      ctx.arc((i * 173) % VIEW_W, (i * 97) % VIEW_H, 15, 0, Math.PI * 2);
      ctx.fill();
    }

    // top HUD: title, level pill, hearts, counters
    label(ctx, 'SUNNY SPOTTERS', 24, 44, 40, '#7a3a26', 'left');
    inked(ctx, box(398, 16, 330, 54, 27), '#ffffff', 3);
    label(ctx, this.level.name, 563, 36, 27, '#b83a28');
    label(ctx, this.level.sub, 563, 58, 17, '#8a6a4a');
    for (let i = 0; i < 3; i++) {
      this.heartShape(ctx, 772 + i * 48, 44, 1.15, i < this.kindness.hearts);
    }
    inked(ctx, box(924, 16, 168, 54, 27), '#3e9e8e', 3);
    label(ctx, 'FOUND ' + this.engine.foundCount + '/' + this.engine.total, 1008, 44, 27, '#ffffff');
    inked(ctx, box(1106, 16, 150, 54, 27), '#e2708a', 3);
    label(ctx, 'LEFT ' + this.engine.remaining, 1181, 44, 27, '#ffffff');

    // panels + divider
    this.stagePanel(ctx, LEFT_X, new Set());
    this.stagePanel(ctx, RIGHT_X, this.engine.altSet());
    for (let i = 0; i < 7; i++) {
      inked(ctx, blob(640, 150 + i * 72, 9, 9), i % 2 ? '#ffd23e' : '#e2708a', 2.4);
    }
    inked(ctx, blob(640, 368, 27, 27), '#ffffff', 3.4);
    label(ctx, '?', 640, 370, 34, '#b83a28');

    // found rings on the right panel: exactly FOUND of them
    for (const d of this.level.diffs) {
      if (!this.engine.found.has(d.id)) continue;
      const rx = RIGHT_X + d.x, ry = PANEL_Y + d.y;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(rx, ry, Math.min(d.r, 46), 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#2e9e4e';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(rx, ry, Math.min(d.r, 46), 0, Math.PI * 2);
      ctx.stroke();
      inked(ctx, blob(rx + Math.min(d.r, 46) * 0.72, ry - Math.min(d.r, 46) * 0.72, 14, 14), '#2e9e4e', 2.6);
      label(ctx, '✓', rx + Math.min(d.r, 46) * 0.72, ry - Math.min(d.r, 46) * 0.72 + 1, 19, '#ffffff');
    }

    // hint pulse + miss mark
    const hint = this.kindness.hintActive(now);
    if (hint) {
      const pulse = 40 + Math.sin(now / 160) * 7;
      ctx.strokeStyle = '#f2a03d';
      ctx.lineWidth = 6;
      ctx.setLineDash([12, 9]);
      ctx.beginPath();
      ctx.arc(RIGHT_X + hint.x, PANEL_Y + hint.y, pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (this.lastMiss && now - this.lastMiss.at < 900) {
      const { x, y } = this.lastMiss;
      strokeLine(ctx, x - 16, y - 16, x + 16, y + 16, '#e2543e', 7);
      strokeLine(ctx, x + 16, y - 16, x - 16, y + 16, '#e2543e', 7);
    }

    // bottom bar: message, progress dots, buttons
    label(ctx, this.message, 24, 682, 25, '#7a3a26', 'left');
    const dotsY = 682;
    const dotsX = 560;
    this.level.diffs.forEach((d, i) => {
      inked(ctx, blob(dotsX + i * 26, dotsY, 10, 10),
        this.engine.found.has(d.id) ? '#2e9e4e' : '#ffffff', 2.6);
    });
    for (const b of this.buttons()) {
      inked(ctx, box(b.x, b.y, b.w, b.h, 22), b.color, 3);
      label(ctx, b.text, b.x + b.w / 2, b.y + b.h / 2 + 1, 21, '#4a2c20');
    }

    // blit + zoom loupe
    const main = this.ctx;
    main.drawImage(this.off, 0, 0);
    if (this.kindness.zoomOn) {
      const { x, y } = this.kindness.loupe;
      const R = 88, zoom = 1.75;
      main.save();
      main.beginPath();
      main.arc(x, y, R, 0, Math.PI * 2);
      main.clip();
      main.drawImage(this.off,
        x - R / zoom, y - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
        x - R, y - R, R * 2, R * 2);
      main.restore();
      main.strokeStyle = '#ffffff';
      main.lineWidth = 11;
      main.beginPath();
      main.arc(x, y, R, 0, Math.PI * 2);
      main.stroke();
      main.strokeStyle = '#b83a28';
      main.lineWidth = 6;
      main.beginPath();
      main.arc(x, y, R, 0, Math.PI * 2);
      main.stroke();
      strokeLine(main, x + R * 0.72, y + R * 0.72, x + R * 1.18, y + R * 1.18, '#8a5a34', 17);
      strokeLine(main, x - 13, y, x + 13, y, 'rgba(184,58,40,0.85)', 3);
      strokeLine(main, x, y - 13, x, y + 13, 'rgba(184,58,40,0.85)', 3);
    }
  }
}
