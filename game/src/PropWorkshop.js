// PropWorkshop — the bright objects that crowd every scene.
// Stalls, boats, trees, pots, crates and lamps, all Path2D-outlined with
// two-tone cel wash and solid alpha, so density never turns into flat
// icon soup. Differences hide in these props: colour, missing, size, shift.

import { INK, inked, celShade, blob, box, poly, strokeLine, softShadow, label } from './SketchKit.js';

export function sun(ctx, x, y, r) {
  ctx.strokeStyle = '#f2a03d';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6));
    ctx.lineTo(x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20));
    ctx.stroke();
  }
  const disc = blob(x, y, r, r);
  inked(ctx, disc, '#ffd23e', 3);
  celShade(ctx, disc, '#f2a03d', x - r, y - r, r * 2, r * 2, 1);
  ctx.fillStyle = '#7a4a12';
  for (const dx of [-r * 0.35, r * 0.35]) {
    ctx.beginPath();
    ctx.arc(x + dx, y - r * 0.1, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#7a4a12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y + r * 0.1, r * 0.4, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
}

export function cloud(ctx, x, y, s, tint = '#ffffff') {
  const p = new Path2D();
  p.moveTo(x - 52 * s, y + 16 * s);
  p.arc(x - 34 * s, y + 8 * s, 20 * s, Math.PI * 0.9, Math.PI * 1.85);
  p.arc(x - 6 * s, y - 8 * s, 27 * s, Math.PI * 1.05, Math.PI * 1.95);
  p.arc(x + 28 * s, y + 2 * s, 22 * s, Math.PI * 1.25, Math.PI * 0.35);
  p.arc(x + 40 * s, y + 14 * s, 15 * s, Math.PI * 1.6, Math.PI * 0.55);
  p.closePath();
  inked(ctx, p, tint, 2.6);
  celShade(ctx, p, 'rgba(120,160,220,0.22)', x - 56 * s, y - 36 * s, 112 * s, 56 * s, 1);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke(p);
}

export function tree(ctx, x, y, s, leaf, leafShade) {
  softShadow(ctx, x, y + 4, 44 * s, 9 * s);
  const trunk = poly([
    [x - 11 * s, y], [x - 6 * s, y - 78 * s], [x + 6 * s, y - 78 * s], [x + 13 * s, y],
  ]);
  inked(ctx, trunk, '#8a5a34', 3);
  celShade(ctx, trunk, '#6b4226', x - 13 * s, y - 78 * s, 26 * s, 78 * s, 1);
  strokeLine(ctx, x, y - 66 * s, x - 34 * s, y - 96 * s, '#8a5a34', 9 * s);
  strokeLine(ctx, x, y - 72 * s, x + 36 * s, y - 104 * s, '#8a5a34', 9 * s);
  const crown = new Path2D();
  crown.ellipse(x, y - 128 * s, 62 * s, 48 * s, 0, 0, Math.PI * 2);
  crown.ellipse(x - 44 * s, y - 100 * s, 38 * s, 32 * s, 0, 0, Math.PI * 2);
  crown.ellipse(x + 46 * s, y - 102 * s, 40 * s, 34 * s, 0, 0, Math.PI * 2);
  inked(ctx, crown, leaf, 3);
  celShade(ctx, crown, leafShade, x - 84 * s, y - 176 * s, 168 * s, 110 * s, 1);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  ctx.ellipse(x - 30 * s, y - 146 * s, 26 * s, 14 * s, -0.4, 0, Math.PI * 2);
  ctx.fill();
}

export function fruitDots(ctx, x, y, s, color, spots) {
  for (const [dx, dy] of spots) {
    inked(ctx, blob(x + dx * s, y + dy * s, 7 * s, 7 * s), color, 2.2);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath();
    ctx.arc(x + dx * s - 2 * s, y + dy * s - 2 * s, 2 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function stall(ctx, x, y, w, awning, awningShade, signText) {
  // posts + counter + striped awning; y is the ground line
  softShadow(ctx, x + w / 2, y + 4, w * 0.55, 9);
  inked(ctx, box(x + 6, y - 168, 10, 168, 4), '#8a5a34', 2.6);
  inked(ctx, box(x + w - 16, y - 168, 10, 168, 4), '#8a5a34', 2.6);
  const counter = box(x, y - 74, w, 74, 6);
  inked(ctx, counter, '#c98a4e', 3);
  celShade(ctx, counter, '#a86c38', x, y - 74, w, 74, 1);
  for (let i = 1; i < 4; i++) {
    strokeLine(ctx, x + 8, y - 74 + i * 18, x + w - 8, y - 74 + i * 18, 'rgba(90,50,20,0.35)', 2.4);
  }
  inked(ctx, box(x - 6, y - 86, w + 12, 14, 5), '#e0aa66', 2.6);
  // awning with scalloped edge and stripes
  const awn = new Path2D();
  awn.moveTo(x - 14, y - 158);
  awn.lineTo(x + 16, y - 204);
  awn.lineTo(x + w - 16, y - 204);
  awn.lineTo(x + w + 14, y - 158);
  const scallops = 6;
  for (let i = scallops; i > 0; i--) {
    const sx = x - 14 + ((w + 28) / scallops) * i;
    awn.arc(sx - (w + 28) / scallops / 2, y - 158, (w + 28) / scallops / 2, 0, Math.PI, false);
  }
  awn.closePath();
  inked(ctx, awn, awning, 3);
  ctx.save();
  ctx.clip(awn);
  ctx.fillStyle = awningShade;
  const stripeW = (w + 28) / 6;
  for (let i = 0; i < 6; i += 2) ctx.fillRect(x - 14 + i * stripeW, y - 210, stripeW, 70);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke(awn);
  if (signText) {
    inked(ctx, box(x + w / 2 - 52, y - 140, 104, 30, 8), '#fff6e0', 2.6);
    label(ctx, signText, x + w / 2, y - 124, 19, '#7a3a26');
  }
}

export function crate(ctx, x, y, w, fruit, fruitShade) {
  softShadow(ctx, x + w / 2, y + 3, w * 0.55, 7);
  const body = poly([[x, y - 40], [x + w, y - 40], [x + w - 7, y], [x + 7, y]]);
  inked(ctx, body, '#b07a42', 2.8);
  celShade(ctx, body, '#8a5c2e', x, y - 40, w, 40, 1);
  strokeLine(ctx, x + 4, y - 26, x + w - 4, y - 26, 'rgba(70,40,15,0.4)', 2.4);
  strokeLine(ctx, x + 6, y - 13, x + w - 6, y - 13, 'rgba(70,40,15,0.4)', 2.4);
  const n = Math.max(3, Math.floor(w / 24));
  for (let i = 0; i < n; i++) {
    const fx = x + 16 + i * ((w - 32) / Math.max(1, n - 1));
    inked(ctx, blob(fx, y - 46, 13, 13), fruit, 2.4);
    ctx.fillStyle = fruitShade;
    ctx.beginPath();
    ctx.ellipse(fx + 5, y - 42, 6, 8, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.arc(fx - 4, y - 51, 3, 0, Math.PI * 2);
    ctx.fill();
    strokeLine(ctx, fx, y - 58, fx + 3, y - 64, '#4a7a2e', 2.6);
  }
}

export function barrel(ctx, x, y, s, wood) {
  softShadow(ctx, x, y + 3, 30 * s, 7 * s);
  const body = new Path2D();
  body.moveTo(x - 24 * s, y - 62 * s);
  body.quadraticCurveTo(x - 32 * s, y - 30 * s, x - 22 * s, y);
  body.lineTo(x + 22 * s, y);
  body.quadraticCurveTo(x + 32 * s, y - 30 * s, x + 24 * s, y - 62 * s);
  body.closePath();
  inked(ctx, body, wood, 2.8);
  celShade(ctx, body, 'rgba(0,0,0,0.18)', x - 32 * s, y - 62 * s, 64 * s, 62 * s, 1);
  inked(ctx, blob(x, y - 62 * s, 24 * s, 7 * s), '#e0aa66', 2.4);
  for (const dy of [-46, -16]) {
    ctx.strokeStyle = '#5a4a3a';
    ctx.lineWidth = 5 * s;
    ctx.beginPath();
    ctx.ellipse(x, y + dy * s, 28 * s, 6 * s, 0, 0, Math.PI);
    ctx.stroke();
  }
}

export function pot(ctx, x, y, s, color) {
  const body = poly([
    [x - 26 * s, y - 40 * s], [x + 26 * s, y - 40 * s],
    [x + 20 * s, y], [x - 20 * s, y],
  ]);
  inked(ctx, body, color, 2.8);
  celShade(ctx, body, 'rgba(0,0,0,0.18)', x - 26 * s, y - 40 * s, 52 * s, 40 * s, 1);
  inked(ctx, blob(x, y - 40 * s, 27 * s, 8 * s), '#5a5a66', 2.4);
  inked(ctx, blob(x, y - 48 * s, 20 * s, 9 * s), '#8a8a96', 2.4);
  inked(ctx, blob(x, y - 56 * s, 6 * s, 6 * s), '#3a3a44', 2.2);
  // steam curls
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 4 * s;
  ctx.lineCap = 'round';
  for (const dx of [-12, 10]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y - 62 * s);
    ctx.quadraticCurveTo(x + (dx - 8) * s, y - 78 * s, x + dx * s, y - 92 * s);
    ctx.stroke();
  }
}

export function tableSet(ctx, x, y, w, cloth) {
  softShadow(ctx, x + w / 2, y + 4, w * 0.55, 8);
  inked(ctx, box(x + 12, y - 58, 10, 58, 4), '#8a5a34', 2.4);
  inked(ctx, box(x + w - 22, y - 58, 10, 58, 4), '#8a5a34', 2.4);
  const top = poly([[x - 8, y - 58], [x + w + 8, y - 58], [x + w - 6, y - 84], [x + 6, y - 84]]);
  inked(ctx, top, cloth, 2.8);
  celShade(ctx, top, 'rgba(0,0,0,0.12)', x - 8, y - 84, w + 16, 26, 1);
  const skirt = poly([[x - 8, y - 58], [x + w + 8, y - 58], [x + w - 2, y - 34], [x + 2, y - 34]]);
  inked(ctx, skirt, cloth, 2.6);
  celShade(ctx, skirt, 'rgba(0,0,0,0.16)', x - 8, y - 58, w + 16, 24, 1);
}

export function lampPost(ctx, x, y, s, glow) {
  inked(ctx, box(x - 4 * s, y - 150 * s, 8 * s, 150 * s, 3 * s), '#3e6b5e', 2.4);
  inked(ctx, blob(x, y - 162 * s, 17 * s, 20 * s), glow, 2.8);
  celShade(ctx, blob(x, y - 162 * s, 17 * s, 20 * s), 'rgba(200,120,20,0.35)', x - 17 * s, y - 182 * s, 34 * s, 40 * s, 1);
  inked(ctx, poly([[x - 20 * s, y - 178 * s], [x + 20 * s, y - 178 * s], [x, y - 196 * s]]), '#3e6b5e', 2.6);
  inked(ctx, blob(x, y - 2 * s, 16 * s, 6 * s), '#2e5247', 2.4);
}

export function boat(ctx, x, y, s, hull, sail) {
  const body = poly([
    [x - 78 * s, y - 34 * s], [x + 82 * s, y - 34 * s],
    [x + 52 * s, y + 8 * s], [x - 48 * s, y + 8 * s],
  ]);
  inked(ctx, body, hull, 3);
  celShade(ctx, body, 'rgba(0,0,0,0.18)', x - 78 * s, y - 34 * s, 160 * s, 42 * s, 1);
  inked(ctx, box(x - 82 * s, y - 44 * s, 168 * s, 13 * s, 5 * s), '#e0aa66', 2.6);
  strokeLine(ctx, x, y - 40 * s, x, y - 150 * s, '#8a5a34', 7 * s);
  const sailP = poly([[x + 6 * s, y - 146 * s], [x + 6 * s, y - 52 * s], [x + 62 * s, y - 52 * s]]);
  inked(ctx, sailP, sail, 2.8);
  celShade(ctx, sailP, 'rgba(0,0,0,0.12)', x, y - 146 * s, 68 * s, 94 * s, 1);
  const jib = poly([[x - 6 * s, y - 138 * s], [x - 6 * s, y - 52 * s], [x - 50 * s, y - 52 * s]]);
  inked(ctx, jib, '#fff6e0', 2.6);
  inked(ctx, poly([[x, y - 150 * s], [x + 30 * s, y - 142 * s], [x, y - 134 * s]]), '#e2543e', 2.2);
}

export function umbrella(ctx, x, y, s, color, shade) {
  strokeLine(ctx, x, y, x, y - 108 * s, '#6b4226', 5 * s);
  const canopy = new Path2D();
  canopy.moveTo(x - 74 * s, y - 96 * s);
  canopy.quadraticCurveTo(x, y - 168 * s, x + 74 * s, y - 96 * s);
  for (let i = 4; i > 0; i--) {
    const sx = x - 74 * s + (148 * s / 4) * i;
    canopy.arc(sx - 18.5 * s, y - 96 * s, 18.5 * s, 0, Math.PI, false);
  }
  canopy.closePath();
  inked(ctx, canopy, color, 3);
  ctx.save();
  ctx.clip(canopy);
  ctx.fillStyle = shade;
  for (let i = 0; i < 4; i += 2) ctx.fillRect(x - 74 * s + i * 37 * s, y - 170 * s, 37 * s, 84 * s);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke(canopy);
  for (let i = 1; i < 4; i++) {
    strokeLine(ctx, x, y - 150 * s, x - 74 * s + i * 37 * s, y - 98 * s, 'rgba(0,0,0,0.25)', 2.4);
  }
}

export function balloon(ctx, x, y, s, color) {
  const b = blob(x, y, 24 * s, 30 * s);
  inked(ctx, b, color, 2.8);
  celShade(ctx, b, 'rgba(0,0,0,0.16)', x - 24 * s, y - 30 * s, 48 * s, 60 * s, 1);
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.beginPath();
  ctx.ellipse(x - 9 * s, y - 12 * s, 6 * s, 10 * s, -0.4, 0, Math.PI * 2);
  ctx.fill();
  inked(ctx, poly([[x - 5 * s, y + 30 * s], [x + 5 * s, y + 30 * s], [x, y + 40 * s]]), color, 2.2);
  ctx.strokeStyle = 'rgba(90,60,40,0.8)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x, y + 40 * s);
  ctx.quadraticCurveTo(x - 12 * s, y + 70 * s, x + 2 * s, y + 98 * s);
  ctx.stroke();
}

export function flower(ctx, x, y, s, petal) {
  strokeLine(ctx, x, y, x, y - 34 * s, '#3e7a2e', 4 * s);
  inked(ctx, blob(x - 10 * s, y - 16 * s, 10 * s, 5 * s), '#57a047', 2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    inked(ctx, blob(x + Math.cos(a) * 11 * s, y - 42 * s + Math.sin(a) * 11 * s, 9 * s, 9 * s), petal, 2.2);
  }
  inked(ctx, blob(x, y - 42 * s, 8 * s, 8 * s), '#ffd23e', 2.2);
}

export function kite(ctx, x, y, s, c1, c2) {
  const left = poly([[x, y - 44 * s], [x - 34 * s, y], [x, y + 52 * s]]);
  const right = poly([[x, y - 44 * s], [x + 34 * s, y], [x, y + 52 * s]]);
  inked(ctx, left, c1, 2.8);
  inked(ctx, right, c2, 2.8);
  strokeLine(ctx, x - 34 * s, y, x + 34 * s, y, INK, 2.2);
  ctx.strokeStyle = 'rgba(90,60,40,0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x, y + 52 * s);
  ctx.quadraticCurveTo(x - 26 * s, y + 96 * s, x - 8 * s, y + 138 * s);
  ctx.stroke();
  for (let i = 1; i <= 3; i++) {
    const tx = x - 14 * s + (i % 2) * 10 * s, ty = y + (52 + i * 26) * s;
    inked(ctx, poly([[tx, ty], [tx - 12 * s, ty - 7 * s], [tx - 12 * s, ty + 7 * s]]), '#e2543e', 2);
    inked(ctx, poly([[tx, ty], [tx + 12 * s, ty - 7 * s], [tx + 12 * s, ty + 7 * s]]), '#ffd23e', 2);
  }
}

export function basket(ctx, x, y, s, fill) {
  softShadow(ctx, x, y + 3, 34 * s, 7 * s);
  const body = poly([[x - 34 * s, y - 34 * s], [x + 34 * s, y - 34 * s], [x + 26 * s, y], [x - 26 * s, y]]);
  inked(ctx, body, '#c98a4e', 2.8);
  celShade(ctx, body, '#a86c38', x - 34 * s, y - 34 * s, 68 * s, 34 * s, 1);
  for (const dy of [-24, -12]) strokeLine(ctx, x - 30 * s, y + dy * s, x + 30 * s, y + dy * s, 'rgba(90,50,20,0.4)', 2.4);
  inked(ctx, blob(x, y - 36 * s, 35 * s, 9 * s), fill, 2.4);
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.arc(x, y - 34 * s, 30 * s, Math.PI, Math.PI * 2);
  ctx.stroke();
}

export function jar(ctx, x, y, s, color) {
  const body = box(x - 13 * s, y - 34 * s, 26 * s, 34 * s, 7 * s);
  inked(ctx, body, color, 2.4);
  celShade(ctx, body, 'rgba(0,0,0,0.16)', x - 13 * s, y - 34 * s, 26 * s, 34 * s, 1);
  inked(ctx, box(x - 14 * s, y - 42 * s, 28 * s, 10 * s, 4 * s), '#8a5a34', 2.2);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(x - 8 * s, y - 28 * s, 5 * s, 20 * s);
}

export function house(ctx, x, y, w, h, wall, roof) {
  const body = box(x, y - h, w, h, 4);
  inked(ctx, body, wall, 3);
  celShade(ctx, body, 'rgba(0,0,0,0.10)', x, y - h, w, h, 1);
  const roofP = poly([[x - 12, y - h], [x + w / 2, y - h - 52], [x + w + 12, y - h]]);
  inked(ctx, roofP, roof, 3);
  celShade(ctx, roofP, 'rgba(0,0,0,0.16)', x - 12, y - h - 52, w + 24, 52, 1);
}

export function windowPane(ctx, x, y, w, h, glass, frame) {
  inked(ctx, box(x, y, w, h, 6), frame, 2.8);
  inked(ctx, box(x + 7, y + 7, w - 14, h - 14, 4), glass, 2.2);
  strokeLine(ctx, x + w / 2, y + 7, x + w / 2, y + h - 7, frame, 5);
  strokeLine(ctx, x + 7, y + h / 2, x + w - 7, y + h / 2, frame, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.moveTo(x + 14, y + h - 14);
  ctx.lineTo(x + w * 0.45, y + 14);
  ctx.lineTo(x + w * 0.62, y + 14);
  ctx.lineTo(x + 30, y + h - 14);
  ctx.closePath();
  ctx.fill();
}

export function fenceRun(ctx, x, y, w, color) {
  for (let i = 0; i < Math.floor(w / 34); i++) {
    const px = x + i * 34;
    inked(ctx, poly([[px, y], [px, y - 52], [px + 11, y - 64], [px + 22, y - 52], [px + 22, y]]), color, 2.4);
  }
  inked(ctx, box(x - 4, y - 44, w + 8, 9, 3), color, 2.2);
  inked(ctx, box(x - 4, y - 22, w + 8, 9, 3), color, 2.2);
}

export function fish(ctx, x, y, s, color, flip = 1) {
  const body = blob(x, y, 26 * s, 13 * s);
  inked(ctx, body, color, 2.6);
  celShade(ctx, body, 'rgba(0,0,0,0.16)', x - 26 * s, y - 13 * s, 52 * s, 26 * s, flip);
  inked(ctx, poly([
    [x - 24 * s * flip, y], [x - 42 * s * flip, y - 14 * s], [x - 42 * s * flip, y + 14 * s],
  ]), color, 2.4);
  ctx.fillStyle = '#2a1a12';
  ctx.beginPath();
  ctx.arc(x + 15 * s * flip, y - 3 * s, 3 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x + 8 * s * flip, y, 9 * s, -1.1, 1.1);
  ctx.stroke();
}
