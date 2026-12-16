// SceneCatalog — four bright busy levels, one per dossier frame.
// Kitchen, morning market, noon harbor, picnic garden. Each stage fills
// the panel edge to edge with small people at work and play; the right
// panel applies that level's difference set (colour, missing, size,
// shift) spread out to the corners. `alt` is the set of difference ids
// active on the panel being staged.

import { INK, inked, celShade, blob, box, poly, strokeLine, label, seeded } from './SketchKit.js';
import { person, cat, dog, bird } from './CharacterCrowd.js';
import {
  sun, cloud, tree, fruitDots, stall, crate, barrel, pot, tableSet, lampPost,
  boat, umbrella, balloon, flower, kite, basket, jar, house, windowPane,
  fenceRun, fish,
} from './PropWorkshop.js';

export const PANEL_W = 600;
export const PANEL_H = 552;

function bunting(ctx, x1, y1, x2, y2, colors, flipIndex = -1, flipColor = '#ffffff') {
  ctx.strokeStyle = 'rgba(90,60,40,0.8)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2);
  ctx.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const bx = x1 + (x2 - x1) * t;
    const by = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 26;
    const c = i === flipIndex ? flipColor : colors[i % colors.length];
    inked(ctx, poly([[bx - 15, by], [bx + 15, by], [bx, by + 30]]), c, 2.2);
  }
}

function clockFace(ctx, x, y, r, hourAngle) {
  inked(ctx, blob(x, y, r, r), '#fff6e0', 3);
  inked(ctx, blob(x, y, r - 7, r - 7), '#ffffff', 2);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strokeLine(ctx, x + Math.cos(a) * (r - 13), y + Math.sin(a) * (r - 13),
      x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8), '#7a5a3a', 2.6);
  }
  strokeLine(ctx, x, y, x + Math.cos(hourAngle) * (r - 18), y + Math.sin(hourAngle) * (r - 18), INK, 5);
  strokeLine(ctx, x, y, x + Math.cos(-1.2) * (r - 12), y + Math.sin(-1.2) * (r - 12), INK, 3.6);
  inked(ctx, blob(x, y, 5, 5), '#e2543e', 2);
}

function groundSpeckle(ctx, y0, h, color, seed, n = 60) {
  const rnd = seeded(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    ctx.ellipse(rnd() * PANEL_W, y0 + rnd() * h, 4 + rnd() * 9, 2.4 + rnd() * 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------------------------------------------------------------- kitchen
function kitchenStage(ctx, alt) {
  ctx.fillStyle = '#ffe3b3';
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // wall tiles
  ctx.strokeStyle = 'rgba(220,160,90,0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= PANEL_W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 392); ctx.stroke(); }
  for (let y = 0; y <= 392; y += 56) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(PANEL_W, y); ctx.stroke(); }
  // floor
  ctx.fillStyle = '#d98e4e';
  ctx.fillRect(0, 392, PANEL_W, PANEL_H - 392);
  ctx.strokeStyle = 'rgba(120,70,30,0.45)';
  for (let x = -40; x < PANEL_W; x += 76) {
    ctx.beginPath(); ctx.moveTo(x, PANEL_H); ctx.lineTo(x + 60, 392); ctx.stroke();
  }
  strokeLine(ctx, 0, 392, PANEL_W, 392, 'rgba(120,70,30,0.6)', 4);
  // rug
  const rug = blob(300, 508, 210, 40);
  inked(ctx, rug, '#e2708a', 3);
  celShade(ctx, rug, '#c2506e', 90, 468, 420, 80, 1);
  inked(ctx, blob(300, 508, 150, 27), '#f2a0b5', 2.4);

  // window with sun + cloud (cloud is a difference)
  inked(ctx, box(28, 30, 168, 168, 10), '#fff6e0', 3.4);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(40, 42, 144, 144, 7);
  ctx.clip();
  ctx.fillStyle = '#aee3ff';
  ctx.fillRect(40, 42, 144, 144);
  ctx.fillStyle = '#8fd07a';
  ctx.fillRect(40, 150, 144, 36);
  sun(ctx, 82, 84, 24);
  if (!alt.has('k-cloud')) cloud(ctx, 140, 76, 0.55);
  tree(ctx, 158, 186, 0.42, '#57a047', '#3e7a2e');
  ctx.restore();
  strokeLine(ctx, 112, 42, 112, 186, '#fff6e0', 8);
  strokeLine(ctx, 40, 114, 184, 114, '#fff6e0', 8);
  inked(ctx, box(20, 196, 184, 14, 5), '#c98a4e', 2.6);
  flower(ctx, 52, 196, 0.8, '#e2543e');
  if (!alt.has('k-flower')) flower(ctx, 172, 196, 0.8, '#7a5fd0');

  bunting(ctx, 216, 26, 584, 20, ['#e2543e', '#ffd23e', '#3e9e8e', '#e2708a'],
    alt.has('k-flag') ? 4 : -1, '#3e6fd0');

  // shelf with jars (one jar colour is a difference)
  inked(ctx, box(392, 118, 192, 13, 5), '#a86c38', 2.6);
  jar(ctx, 420, 118, 1, '#e2708a');
  jar(ctx, 466, 118, 1.15, alt.has('k-jar') ? '#3e9e8e' : '#f2a03d');
  jar(ctx, 514, 118, 1, '#7a5fd0');
  jar(ctx, 556, 118, 0.9, '#e2543e');
  inked(ctx, box(392, 196, 192, 13, 5), '#a86c38', 2.6);
  jar(ctx, 424, 196, 0.95, '#3e9e8e');
  jar(ctx, 472, 196, 1.05, '#ffd23e');
  jar(ctx, 522, 196, 0.95, '#e2708a');
  // hanging pans
  for (const [px, pc] of [[252, '#8a8a96'], [300, '#c96a3e'], [348, '#8a8a96']]) {
    strokeLine(ctx, px, 66, px, 92, '#6b4a2e', 4);
    inked(ctx, blob(px, 116, 24, 24), pc, 2.8);
    inked(ctx, blob(px, 116, 16, 16), 'rgba(255,255,255,0.35)', 2);
  }
  clockFace(ctx, 300, 190, 34, alt.has('k-clock') ? 2.4 : -2.2);

  // stove + pot (lid colour difference) + cook stirring
  inked(ctx, box(36, 316, 150, 118, 8), '#f4f0e6', 3);
  celShade(ctx, box(36, 316, 150, 118, 8), 'rgba(0,0,0,0.10)', 36, 316, 150, 118, 1);
  inked(ctx, box(52, 348, 118, 66, 7), '#3a3a44', 2.6);
  inked(ctx, box(60, 356, 102, 50, 5), '#f28a3d', 2.2);
  for (const bx of [66, 112, 156]) inked(ctx, blob(bx, 328, 15, 6), '#3a3a44', 2.2);
  pot(ctx, 112, 326, 1.05, alt.has('k-pot') ? '#3e6fd0' : '#e2543e');
  person(ctx, { x: 226, y: 452, s: 1.12, pose: 'stir', shirt: '#ffffff', shirtShade: '#d8d2c4', pants: '#3a3a44', hat: '#ffffff', skin: '#f2b98a', apron: '#e2543e' });
  strokeLine(ctx, 246, 372, 168, 330, '#8a5a34', 6);

  // table with breakfast, kid pointing, grandma holding a pie
  tableSet(ctx, 300, 478, 190, '#fff6e0');
  inked(ctx, blob(348, 396, 30, 11), '#ffffff', 2.4);
  inked(ctx, blob(348, 392, 20, 9), '#f2c14e', 2.2);
  inked(ctx, blob(348, 388, 9, 7), '#ffd23e', 2);
  basket(ctx, 438, 402, 0.9, '#e0aa66');
  jar(ctx, 478, 398, 0.8, '#e2708a');
  person(ctx, { x: 322, y: 540, s: 0.82, pose: 'point', shirt: '#3e9e8e', shirtShade: '#2e7a6c', pants: '#e2543e', hair: '#222222', skin: '#c98a5e' });
  person(ctx, { x: 478, y: 462, s: 1.05, pose: 'hold', shirt: '#7a5fd0', shirtShade: '#5c45a8', pants: '#4a3a6b', hair: '#e8e8e8', bun: true, skin: '#ffd9b3', apron: '#fff6e0' });
  inked(ctx, blob(514, 398, 30, 11), '#c98a4e', 2.6);
  inked(ctx, blob(514, 394, 24, 8), '#e2708a', 2.2);

  // fridge with magnets (one magnet colour is a difference)
  inked(ctx, box(506, 226, 82, 168, 9), '#bfe3ea', 3);
  celShade(ctx, box(506, 226, 82, 168, 9), 'rgba(60,120,150,0.25)', 506, 226, 82, 168, 1);
  strokeLine(ctx, 506, 282, 588, 282, 'rgba(60,110,140,0.7)', 4);
  inked(ctx, box(514, 240, 7, 34, 3), '#7ab5c4', 2);
  inked(ctx, blob(540, 252, 9, 9), '#e2543e', 2.2);
  inked(ctx, blob(564, 268, 9, 9), alt.has('k-magnet') ? '#ffd23e' : '#3e9e8e', 2.2);
  inked(ctx, blob(538, 306, 9, 9), '#7a5fd0', 2.2);
  inked(ctx, box(552, 316, 26, 34, 3), '#ffffff', 2);
  label(ctx, 'PIE', 565, 333, 13, '#e2543e');

  // sweeper + cat (cat colour is a difference) + plant corner
  person(ctx, { x: 96, y: 544, s: 1.0, pose: 'sweep', shirt: '#f2a03d', shirtShade: '#c97a2e', pants: '#2e6f8e', hair: '#6b3a1e', skin: '#8a5a3b' });
  strokeLine(ctx, 128, 470, 168, 538, '#8a5a34', 6);
  inked(ctx, poly([[168, 538], [146, 552], [192, 552]]), '#ffd23e', 2.4);
  cat(ctx, 452, 544, 0.95, alt.has('k-cat') ? '#f2f2f2' : '#f28a3d');
  inked(ctx, poly([[540, 552], [548, 508], [584, 508], [592, 552]]), '#c96a3e', 2.6);
  tree(ctx, 566, 512, 0.5, '#57a047', '#3e7a2e');
  person(ctx, { x: 420, y: 452, s: 0.95, pose: 'carry', flip: true, shirt: '#e2708a', shirtShade: '#c2506e', pants: '#3e6fd0', hair: '#3a2418', bun: true, skin: '#ffe3c2' });
  inked(ctx, box(392, 392, 56, 12, 5), '#c98a4e', 2.4);
  inked(ctx, blob(420, 386, 20, 10), '#ffffff', 2.2);
  inked(ctx, blob(420, 382, 13, 8), '#e2543e', 2);
}

// ---------------------------------------------------------------- market
function marketStage(ctx, alt) {
  ctx.fillStyle = '#aee3ff';
  ctx.fillRect(0, 0, PANEL_W, 300);
  ctx.fillStyle = '#f7d9a0';
  ctx.fillRect(0, 300, PANEL_W, PANEL_H - 300);
  groundSpeckle(ctx, 310, 230, 'rgba(190,140,80,0.35)', 41);
  sun(ctx, 66, 66, alt.has('m-sun') ? 30 : 40);
  cloud(ctx, alt.has('m-cloud') ? 300 : 238, 58, 0.8);
  cloud(ctx, 492, 92, 0.65);
  if (!alt.has('m-bird')) bird(ctx, 392, 66, 0.9, '#3e6fd0');
  bird(ctx, 448, 110, 0.7, '#e2708a', -1);
  // backdrop houses
  house(ctx, 118, 302, 104, 118, '#ffe0b3', '#e2543e');
  windowPane(ctx, 140, 222, 34, 42, '#aee3ff', '#fff6e0');
  windowPane(ctx, 184, 222, 34, 42, '#aee3ff', '#fff6e0');
  house(ctx, 392, 302, 116, 132, '#ffd9d9', '#3e9e8e');
  windowPane(ctx, 414, 210, 36, 44, '#aee3ff', '#fff6e0');
  windowPane(ctx, 460, 210, 36, 44, '#aee3ff', '#fff6e0');
  tree(ctx, 330, 306, 0.72, '#57a047', '#3e7a2e');
  fruitDots(ctx, 330, 306, 0.72, '#e2543e', [[-40, -140], [18, -158], [48, -118], [-8, -112]]);
  bunting(ctx, 8, 128, 592, 118, ['#e2543e', '#ffd23e', '#3e9e8e', '#3e6fd0'],
    alt.has('m-flag') ? 2 : -1, '#e2708a');

  // two stalls; sign word + crate fruit are differences
  stall(ctx, 18, 452, 236, '#e2543e', '#ffffff', alt.has('m-sign') ? 'FRUITS' : 'FRUIT');
  crate(ctx, 30, 392, 96, '#f28a3d', '#c96a1e');
  crate(ctx, 140, 392, 96, alt.has('m-fruit') ? '#7a5fd0' : '#e2543e', '#a83a28');
  crate(ctx, 44, 478, 110, '#ffd23e', '#d8a81e');
  person(ctx, { x: 136, y: 398, s: 0.92, pose: 'wave', shirt: '#3e9e8e', shirtShade: '#2e7a6c', pants: '#7a4a26', hat: '#ffd23e', skin: '#c98a5e' });
  stall(ctx, 348, 452, 236, '#3e6fd0', '#ffffff', 'BREAD');
  crate(ctx, 362, 392, 96, '#e0aa66', '#b07a42');
  crate(ctx, 472, 392, 96, '#c98a4e', '#8a5c2e');
  basket(ctx, 420, 478, 1.0, '#e0aa66');
  basket(ctx, 524, 478, 1.0, '#f2c14e');
  person(ctx, { x: 466, y: 398, s: 0.92, pose: 'hold', flip: true, shirt: '#e2708a', shirtShade: '#c2506e', pants: '#4a3a6b', hair: '#3a2418', bun: true, skin: '#ffd9b3', apron: '#fff6e0' });

  // crowd in front: shoppers, kid with balloon (balloon colour diff),
  // hat colour diff, dog collar is scenery, lamp glow diff
  person(ctx, { x: 84, y: 548, s: 1.05, pose: 'carry', shirt: '#ffd23e', shirtShade: '#d8a81e', pants: '#2e6f8e', hair: '#222222', skin: '#8a5a3b' });
  basket(ctx, 84, 492, 0.85, '#e2543e');
  person(ctx, { x: 196, y: 540, s: 0.8, pose: 'point', shirt: '#e2543e', shirtShade: '#b83a28', pants: '#3e9e8e', hair: '#6b3a1e', skin: '#ffe3c2' });
  balloon(ctx, 238, 372, 0.95, alt.has('m-balloon') ? '#3e9e8e' : '#e2708a');
  person(ctx, { x: 300, y: 552, s: 1.08, pose: 'walk', shirt: '#7a5fd0', shirtShade: '#5c45a8', pants: '#3a3a44', hat: alt.has('m-hat') ? '#e2543e' : '#3e9e8e', skin: '#f2b98a' });
  person(ctx, { x: 398, y: 544, s: 0.98, pose: 'carry', flip: true, shirt: '#3e6fd0', shirtShade: '#2e54a8', pants: '#e0aa66', hair: '#c98a2e', bun: true, skin: '#ffd9b3' });
  basket(ctx, 398, 490, 0.8, '#ffd23e');
  person(ctx, { x: 500, y: 552, s: 1.02, pose: 'wave', shirt: '#57a047', shirtShade: '#3e7a2e', pants: '#7a4a26', hair: '#3a2418', beard: '#6b3a1e', skin: '#c98a5e' });
  if (!alt.has('m-dog')) dog(ctx, 552, 548, 0.85, '#e0aa66', -1);
  lampPost(ctx, 288, 470, 0.92, alt.has('m-lamp') ? '#fff6e0' : '#ffd23e');
  barrel(ctx, 250, 486, 0.85, '#b07a42');
  cat(ctx, 330, 500, 0.8, '#8a8a96');
}

// ---------------------------------------------------------------- harbor
function harborStage(ctx, alt) {
  ctx.fillStyle = '#aee3ff';
  ctx.fillRect(0, 0, PANEL_W, 268);
  ctx.fillStyle = '#3ea6c9';
  ctx.fillRect(0, 268, PANEL_W, 168);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  const rnd = seeded(97);
  for (let i = 0; i < 26; i++) {
    const wx = 14 + rnd() * 560, wy = 282 + rnd() * 140;
    ctx.beginPath();
    ctx.arc(wx, wy, 13, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }
  sun(ctx, 540, 62, 36);
  cloud(ctx, 120, 62, 0.85);
  cloud(ctx, alt.has('h-cloud') ? 396 : 330, 96, 0.62);
  if (!alt.has('h-gull')) bird(ctx, 452, 150, 0.95, '#ffffff');
  bird(ctx, 210, 128, 0.75, '#ffffff', -1);
  bird(ctx, 262, 168, 0.6, '#dfeef5');

  // lighthouse on rocks (stripe colour is a difference)
  inked(ctx, poly([[18, 300], [52, 252], [112, 252], [142, 300]]), '#8a8a96', 3);
  celShade(ctx, poly([[18, 300], [52, 252], [112, 252], [142, 300]]), 'rgba(0,0,0,0.18)', 18, 252, 124, 48, 1);
  const tower = poly([[58, 256], [66, 118], [98, 118], [106, 256]]);
  inked(ctx, tower, '#ffffff', 3);
  ctx.save();
  ctx.clip(tower);
  ctx.fillStyle = alt.has('h-stripe') ? '#3e6fd0' : '#e2543e';
  ctx.fillRect(54, 148, 56, 26);
  ctx.fillRect(54, 202, 56, 26);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke(tower);
  inked(ctx, box(62, 92, 40, 30, 5), '#ffd23e', 2.8);
  inked(ctx, poly([[56, 94], [108, 94], [82, 66]]), '#3a3a44', 2.8);
  windowPane(ctx, 74, 228, 18, 24, '#3a3a44', '#fff6e0');

  // boats (sail colour + flag presence are differences)
  boat(ctx, 268, 372, 1.0, '#e2543e', alt.has('h-sail') ? '#ffd23e' : '#ffffff');
  boat(ctx, 478, 330, 0.72, '#3e6fd0', '#e2708a');
  boat(ctx, 150, 424, 0.62, '#3e9e8e', '#fff6e0');
  if (!alt.has('h-flag')) {
    strokeLine(ctx, 478, 330 - 108, 478, 330 - 150, '#8a5a34', 4);
    inked(ctx, poly([[478, 182], [506, 190], [478, 198]]), '#ffd23e', 2.2);
  }
  fish(ctx, 356, 428, 0.9, '#f28a3d');
  fish(ctx, 452, 404, 0.7, '#7ac9e2', -1);
  if (!alt.has('h-fish')) fish(ctx, 96, 372, 0.75, '#e2708a');

  // dock
  ctx.fillStyle = '#c98a4e';
  ctx.fillRect(0, 436, PANEL_W, PANEL_H - 436);
  ctx.strokeStyle = 'rgba(120,70,30,0.5)';
  ctx.lineWidth = 3;
  for (let x = 0; x <= PANEL_W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 436); ctx.lineTo(x - 18, PANEL_H); ctx.stroke(); }
  strokeLine(ctx, 0, 436, PANEL_W, 436, '#8a5c2e', 6);
  for (const px of [40, 300, 556]) inked(ctx, box(px, 436, 16, 62, 5), '#8a5c2e', 2.6);

  // dock crowd: fisher with rod, crate carrier, kid waving, vendor
  person(ctx, { x: 120, y: 548, s: 1.05, pose: 'hold', shirt: '#ffd23e', shirtShade: '#d8a81e', pants: '#2e6f8e', hat: '#e0aa66', skin: '#8a5a3b', beard: '#3a2418' });
  strokeLine(ctx, 150, 468, 226, 392, '#6b4226', 5);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(226, 392);
  ctx.lineTo(226, 452);
  ctx.stroke();
  inked(ctx, blob(226, 456, 6, 6), '#e2543e', 2);
  person(ctx, { x: 262, y: 552, s: 1.02, pose: 'carry', shirt: '#e2543e', shirtShade: '#b83a28', pants: '#3a3a44', hair: '#222222', skin: '#c98a5e' });
  crate(ctx, 216, 500, 92, '#7ac9e2', '#4a9ec4');
  person(ctx, { x: 382, y: 544, s: 0.8, pose: 'wave', shirt: '#3e9e8e', shirtShade: '#2e7a6c', pants: '#ffd23e', hair: '#6b3a1e', skin: '#ffe3c2' });
  person(ctx, { x: 470, y: 552, s: 1.06, pose: 'point', flip: true, shirt: '#ffffff', shirtShade: '#d8d2c4', pants: '#3e6fd0', hat: '#ffffff', skin: '#f2b98a', stripe: '#3e6fd0' });
  barrel(ctx, 540, 548, 0.95, '#b07a42');
  barrel(ctx, 52, 500, 0.8, '#a86c38');
  // bucket (colour difference) + coiled rope + cat on crate
  const bucket = poly([[322, 508], [362, 508], [356, 546], [328, 546]]);
  inked(ctx, bucket, alt.has('h-bucket') ? '#e2708a' : '#3e9e8e', 2.8);
  celShade(ctx, bucket, 'rgba(0,0,0,0.16)', 322, 508, 40, 38, 1);
  ctx.strokeStyle = '#d8b878';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(420, 540, 30, 10, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(420, 532, 22, 8, 0, 0, Math.PI * 2);
  ctx.stroke();
  crate(ctx, 158, 552, 84, '#f28a3d', '#c96a1e');
  cat(ctx, 200, 500, 0.8, alt.has('h-cat') ? '#f28a3d' : '#3a3a44');
  lampPost(ctx, 576, 500, 0.85, alt.has('h-lamp') ? '#ffd23e' : '#fff6e0');
}

// ---------------------------------------------------------------- garden
function gardenStage(ctx, alt) {
  ctx.fillStyle = '#aee3ff';
  ctx.fillRect(0, 0, PANEL_W, 250);
  ctx.fillStyle = '#8fd07a';
  ctx.fillRect(0, 250, PANEL_W, PANEL_H - 250);
  groundSpeckle(ctx, 260, 280, 'rgba(70,140,60,0.35)', 63, 80);
  sun(ctx, 62, 60, 36);
  cloud(ctx, 250, 56, 0.8);
  cloud(ctx, 486, 84, 0.66);
  kite(ctx, 430, 108, 0.95, alt.has('g-kite') ? '#3e6fd0' : '#e2543e', '#ffd23e');
  if (!alt.has('g-butterfly')) {
    inked(ctx, blob(168, 150, 13, 9), '#e2708a', 2.2);
    inked(ctx, blob(192, 150, 13, 9), '#e2708a', 2.2);
    inked(ctx, blob(180, 154, 5, 11), '#4a2c20', 2);
  }
  bird(ctx, 320, 140, 0.7, '#3e9e8e');
  fenceRun(ctx, 6, 322, 588, '#fff6e0');
  tree(ctx, 92, 360, 1.05, '#57a047', '#3e7a2e');
  fruitDots(ctx, 92, 360, 1.05, alt.has('g-apples') ? '#ffd23e' : '#e2543e',
    [[-52, -150], [6, -172], [54, -132], [-16, -118], [36, -168]]);
  tree(ctx, 516, 352, 0.92, '#6cb85a', '#4a8a3e');
  fruitDots(ctx, 516, 352, 0.92, '#e2708a', [[-40, -138], [22, -152], [48, -112]]);
  tree(ctx, 300, 330, 0.66, '#57a047', '#3e7a2e');
  // flower beds (one flower colour + one missing are differences)
  flower(ctx, 40, 470, 1.0, '#e2543e');
  flower(ctx, 84, 492, 0.9, alt.has('g-flower') ? '#3e6fd0' : '#e2708a');
  if (!alt.has('g-tulip')) flower(ctx, 560, 478, 1.0, '#ffd23e');
  flower(ctx, 520, 506, 0.9, '#7a5fd0');
  flower(ctx, 150, 530, 0.85, '#f28a3d');
  flower(ctx, 452, 540, 0.85, '#e2543e');

  // picnic blanket + food (cake colour difference)
  const blanket = poly([[196, 470], [404, 470], [440, 552], [160, 552]]);
  inked(ctx, blanket, '#e2543e', 3);
  ctx.save();
  ctx.clip(blanket);
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 6; i++) ctx.fillRect(160 + i * 48, 462, 24, 96);
  for (let i = 0; i < 3; i++) ctx.fillRect(152, 478 + i * 28, 296, 13);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke(blanket);
  basket(ctx, 252, 516, 1.0, '#e0aa66');
  inked(ctx, blob(336, 508, 34, 12), '#ffffff', 2.6);
  inked(ctx, box(312, 478, 48, 26, 6), alt.has('g-cake') ? '#7ac9e2' : '#e2708a', 2.6);
  inked(ctx, blob(336, 474, 8, 8), '#e2543e', 2.2);
  jar(ctx, 392, 520, 0.85, '#ffd23e');
  inked(ctx, blob(300, 538, 22, 9), '#ffffff', 2.2);
  fruitDots(ctx, 300, 538, 0.8, '#e2543e', [[-12, -4], [4, -8], [16, -2]]);

  // people: picnickers, kid chasing dog, grandpa on bench (hat diff),
  // girl with balloon (balloon missing diff), sweeper of leaves
  person(ctx, { x: 196, y: 478, s: 0.92, pose: 'sit', shirt: '#ffd23e', shirtShade: '#d8a81e', pants: '#e2543e', hair: '#3a2418', bun: true, skin: '#c98a5e' });
  person(ctx, { x: 412, y: 482, s: 0.95, pose: 'hold', flip: true, shirt: '#3e6fd0', shirtShade: '#2e54a8', pants: '#3a3a44', hair: '#222222', skin: '#8a5a3b' });
  person(ctx, { x: 116, y: 552, s: 0.78, pose: 'walk', shirt: '#e2708a', shirtShade: '#c2506e', pants: '#3e9e8e', hair: '#6b3a1e', skin: '#ffe3c2' });
  dog(ctx, 196, 552, 0.8, alt.has('g-dog') ? '#f2f2f2' : '#c98a4e');
  inked(ctx, box(452, 452, 128, 14, 5), '#a86c38', 2.6);
  inked(ctx, box(452, 416, 128, 12, 5), '#a86c38', 2.6);
  inked(ctx, box(462, 466, 12, 40, 4), '#8a5c2e', 2.4);
  inked(ctx, box(558, 466, 12, 40, 4), '#8a5c2e', 2.4);
  person(ctx, { x: 516, y: 470, s: 0.98, pose: 'sit', shirt: '#57a047', shirtShade: '#3e7a2e', pants: '#7a4a26', hat: alt.has('g-hat') ? '#e2543e' : '#e0aa66', beard: '#e8e8e8', skin: '#ffd9b3' });
  person(ctx, { x: 330, y: 420, s: 0.8, pose: 'point', shirt: '#7a5fd0', shirtShade: '#5c45a8', pants: '#ffd23e', hair: '#3a2418', skin: '#f2b98a' });
  if (!alt.has('g-balloon')) balloon(ctx, 376, 300, 0.9, '#3e9e8e');
  person(ctx, { x: 52, y: 420, s: 0.9, pose: 'sweep', shirt: '#f28a3d', shirtShade: '#c96a1e', pants: '#2e6f8e', hair: '#222222', skin: '#8a5a3b' });
  strokeLine(ctx, 80, 356, 112, 418, '#8a5a34', 5);
  inked(ctx, poly([[112, 418], [94, 434], [132, 434]]), '#ffd23e', 2.2);
  umbrella(ctx, 470, 420, 0.72, alt.has('g-umbrella') ? '#3e9e8e' : '#e2708a', '#ffffff');
  if (!alt.has('g-cat')) cat(ctx, 452, 552, 0.85, '#f2f2f2', -1);
}

export const LEVELS = [
  {
    id: 'kitchen', name: 'SUNNY KITCHEN', sub: 'Level 1 · breakfast rush',
    stage: kitchenStage,
    diffs: [
      { id: 'k-cloud', x: 140, y: 76, r: 42, kind: 'missing', label: 'the little cloud' },
      { id: 'k-flag', x: 400, y: 62, r: 36, kind: 'colour', label: 'a bunting flag' },
      { id: 'k-jar', x: 466, y: 96, r: 36, kind: 'colour', label: 'the honey jar' },
      { id: 'k-flower', x: 172, y: 168, r: 34, kind: 'missing', label: 'the purple flower' },
      { id: 'k-clock', x: 300, y: 190, r: 40, kind: 'shift', label: 'the clock hands' },
      { id: 'k-magnet', x: 564, y: 268, r: 32, kind: 'colour', label: 'a fridge magnet' },
      { id: 'k-pot', x: 112, y: 300, r: 44, kind: 'colour', label: 'the soup pot' },
      { id: 'k-cat', x: 452, y: 520, r: 44, kind: 'colour', label: 'the kitchen cat' },
    ],
  },
  {
    id: 'market', name: 'MORNING MARKET', sub: 'Level 2 · fruit and bread',
    stage: marketStage,
    diffs: [
      { id: 'm-sun', x: 66, y: 66, r: 52, kind: 'size', label: 'the sun' },
      { id: 'm-cloud', x: 268, y: 58, r: 56, kind: 'shift', label: 'the drifting cloud' },
      { id: 'm-bird', x: 392, y: 66, r: 36, kind: 'missing', label: 'the blue bird' },
      { id: 'm-flag', x: 172, y: 150, r: 36, kind: 'colour', label: 'a bunting flag' },
      { id: 'm-sign', x: 136, y: 328, r: 48, kind: 'word', label: 'the fruit sign' },
      { id: 'm-fruit', x: 188, y: 352, r: 46, kind: 'colour', label: 'the apple crate' },
      { id: 'm-balloon', x: 238, y: 372, r: 42, kind: 'colour', label: 'the balloon' },
      { id: 'm-lamp', x: 288, y: 322, r: 40, kind: 'colour', label: 'the lamp glow' },
      { id: 'm-hat', x: 300, y: 424, r: 38, kind: 'colour', label: 'the shopper hat' },
      { id: 'm-dog', x: 552, y: 510, r: 44, kind: 'missing', label: 'the market dog' },
    ],
  },
  {
    id: 'harbor', name: 'NOON HARBOR', sub: 'Level 3 · boats and fish',
    stage: harborStage,
    diffs: [
      { id: 'h-cloud', x: 363, y: 96, r: 52, kind: 'shift', label: 'the drifting cloud' },
      { id: 'h-gull', x: 452, y: 150, r: 38, kind: 'missing', label: 'the white gull' },
      { id: 'h-stripe', x: 82, y: 188, r: 46, kind: 'colour', label: 'the lighthouse stripes' },
      { id: 'h-flag', x: 492, y: 190, r: 36, kind: 'missing', label: 'the boat flag' },
      { id: 'h-sail', x: 300, y: 282, r: 52, kind: 'colour', label: 'the big sail' },
      { id: 'h-fish', x: 96, y: 372, r: 40, kind: 'missing', label: 'the pink fish' },
      { id: 'h-bucket', x: 342, y: 526, r: 38, kind: 'colour', label: 'the fish bucket' },
      { id: 'h-cat', x: 200, y: 476, r: 40, kind: 'colour', label: 'the dock cat' },
      { id: 'h-lamp', x: 576, y: 362, r: 40, kind: 'colour', label: 'the dock lamp' },
    ],
  },
  {
    id: 'garden', name: 'PICNIC GARDEN', sub: 'Level 4 · cake and kite',
    stage: gardenStage,
    diffs: [
      { id: 'g-kite', x: 430, y: 108, r: 48, kind: 'colour', label: 'the kite' },
      { id: 'g-butterfly', x: 180, y: 152, r: 36, kind: 'missing', label: 'the butterfly' },
      { id: 'g-balloon', x: 376, y: 300, r: 42, kind: 'missing', label: 'the green balloon' },
      { id: 'g-apples', x: 92, y: 210, r: 58, kind: 'colour', label: 'the apples' },
      { id: 'g-flower', x: 84, y: 458, r: 36, kind: 'colour', label: 'the pink flower' },
      { id: 'g-tulip', x: 560, y: 444, r: 36, kind: 'missing', label: 'the yellow tulip' },
      { id: 'g-cake', x: 336, y: 492, r: 44, kind: 'colour', label: 'the picnic cake' },
      { id: 'g-hat', x: 516, y: 352, r: 40, kind: 'colour', label: 'grandpa hat' },
      { id: 'g-dog', x: 196, y: 522, r: 46, kind: 'colour', label: 'the picnic dog' },
      { id: 'g-cat', x: 452, y: 526, r: 42, kind: 'missing', label: 'the white cat' },
      { id: 'g-umbrella', x: 470, y: 362, r: 52, kind: 'colour', label: 'the parasol' },
    ],
  },
];
