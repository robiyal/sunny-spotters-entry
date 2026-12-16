// CharacterCrowd — small busy people who fill every bright scene.
// Each person has a face (eyes with catchlights, smile, cheeks), hair or a
// hat, a two-tone cel-washed outfit, and an activity pose: stirring,
// carrying, waving, sweeping, pointing, sitting, walking, holding.
// Poses are what make the crowd read as alive in the dossier thumbnail.

import { INK, inked, celShade, blob, box, poly, strokeLine, softShadow } from './SketchKit.js';

const SKINS = ['#ffd9b3', '#f2b98a', '#c98a5e', '#8a5a3b', '#ffe3c2'];
const HAIRS = ['#3a2418', '#6b3a1e', '#c98a2e', '#222222', '#b0b0b0', '#7a2e2e'];

export function person(ctx, o) {
  const s = o.s || 1;
  const x = o.x, feet = o.y;
  const skin = o.skin || SKINS[0];
  const shirt = o.shirt || '#e2543e';
  const shirtShade = o.shirtShade || '#b83a28';
  const pants = o.pants || '#2e6f8e';
  const hair = o.hair || HAIRS[0];
  const pose = o.pose || 'wave';
  const flip = o.flip ? -1 : 1;
  const headY = feet - 108 * s;
  const hipY = feet - 46 * s;

  softShadow(ctx, x, feet + 4 * s, 30 * s, 7 * s);

  // legs
  const stride = pose === 'walk' ? 14 * s : 9 * s;
  const legL = box(x - stride - 7 * s, hipY, 13 * s, feet - hipY - 6 * s, 5 * s);
  const legR = box(x + stride - 6 * s, hipY, 13 * s, feet - hipY - 6 * s, 5 * s);
  inked(ctx, legL, pants, 2.6 * s);
  inked(ctx, legR, pants, 2.6 * s);
  celShade(ctx, legR, 'rgba(0,0,0,0.16)', x + stride - 6 * s, hipY, 13 * s, feet - hipY, 1);
  // shoes
  inked(ctx, blob(x - stride - 2 * s, feet - 3 * s, 11 * s, 6 * s), '#5a3a26', 2.4 * s);
  inked(ctx, blob(x + stride + 3 * s, feet - 3 * s, 11 * s, 6 * s), '#5a3a26', 2.4 * s);

  // torso: rounded trapezoid shirt with cel shade on the away side
  const torso = poly([
    [x - 24 * s, hipY + 6 * s], [x - 20 * s, headY + 26 * s],
    [x + 20 * s, headY + 26 * s], [x + 24 * s, hipY + 6 * s],
  ]);
  inked(ctx, torso, shirt, 3 * s);
  celShade(ctx, torso, shirtShade, x - 24 * s, headY + 26 * s, 48 * s, hipY - headY, flip);
  if (o.apron) {
    const ap = poly([
      [x - 15 * s, headY + 34 * s], [x + 15 * s, headY + 34 * s],
      [x + 17 * s, hipY + 4 * s], [x - 17 * s, hipY + 4 * s],
    ]);
    inked(ctx, ap, o.apron, 2.4 * s);
    celShade(ctx, ap, 'rgba(0,0,0,0.10)', x - 17 * s, headY + 34 * s, 34 * s, hipY - headY, flip);
  }
  if (o.stripe) {
    ctx.save();
    ctx.clip(torso);
    ctx.fillStyle = o.stripe;
    ctx.fillRect(x - 24 * s, headY + 48 * s, 48 * s, 9 * s);
    ctx.restore();
  }

  // arms by pose (drawn over torso, hands are skin circles)
  const shY = headY + 34 * s;
  const arm = (x1, y1, x2, y2) => {
    strokeLine(ctx, x1, y1, x2, y2, shirt, 13 * s);
    strokeLine(ctx, x1, y1, x2, y2, INK, 2.2 * s);
    inked(ctx, blob(x2, y2, 7.5 * s, 7.5 * s), skin, 2.4 * s);
    return [x2, y2];
  };
  let handA = null, handB = null;
  if (pose === 'wave') {
    handA = arm(x - 18 * s, shY, x - 34 * s, shY + 30 * s);
    handB = arm(x + 18 * s, shY, x + 36 * s * flip, shY - 34 * s);
  } else if (pose === 'carry') {
    handA = arm(x - 18 * s, shY, x - 26 * s, shY + 34 * s);
    handB = arm(x + 18 * s, shY, x + 26 * s, shY + 34 * s);
  } else if (pose === 'stir' || pose === 'hold') {
    handA = arm(x - 18 * s, shY, x + 6 * s * flip, shY + 36 * s);
    handB = arm(x + 18 * s, shY, x + 30 * s * flip, shY + 22 * s);
  } else if (pose === 'sweep') {
    handA = arm(x - 18 * s, shY, x + 16 * s * flip, shY + 44 * s);
    handB = arm(x + 18 * s, shY, x + 34 * s * flip, shY + 58 * s);
  } else if (pose === 'point') {
    handA = arm(x - 18 * s, shY, x - 32 * s, shY + 28 * s);
    handB = arm(x + 18 * s, shY, x + 46 * s * flip, shY - 6 * s);
  } else if (pose === 'sit') {
    handA = arm(x - 18 * s, shY, x - 30 * s, shY + 26 * s);
    handB = arm(x + 18 * s, shY, x + 30 * s, shY + 26 * s);
  } else { // walk
    handA = arm(x - 18 * s, shY, x - 36 * s, shY + 18 * s);
    handB = arm(x + 18 * s, shY, x + 34 * s, shY + 30 * s);
  }

  // head + face
  const head = blob(x, headY, 19 * s, 20 * s);
  inked(ctx, head, skin, 3 * s);
  celShade(ctx, head, 'rgba(160,90,40,0.20)', x - 19 * s, headY - 20 * s, 38 * s, 40 * s, flip);
  // hair cap or hat
  if (o.hat) {
    inked(ctx, blob(x, headY - 13 * s, 27 * s, 8 * s), o.hat, 2.6 * s);
    const crown = poly([
      [x - 17 * s, headY - 14 * s], [x - 13 * s, headY - 32 * s],
      [x + 13 * s, headY - 32 * s], [x + 17 * s, headY - 14 * s],
    ]);
    inked(ctx, crown, o.hat, 2.6 * s);
    celShade(ctx, crown, 'rgba(0,0,0,0.18)', x - 17 * s, headY - 32 * s, 34 * s, 20 * s, flip);
  } else if (o.bun) {
    inked(ctx, blob(x + 13 * s * flip, headY - 18 * s, 9 * s, 9 * s), hair, 2.4 * s);
    const cap = new Path2D();
    cap.ellipse(x, headY - 4 * s, 19 * s, 17 * s, 0, Math.PI, Math.PI * 2);
    cap.closePath();
    inked(ctx, cap, hair, 2.6 * s);
  } else {
    const cap = new Path2D();
    cap.ellipse(x, headY - 5 * s, 19 * s, 16 * s, 0, Math.PI * 1.02, Math.PI * 1.98);
    cap.closePath();
    inked(ctx, cap, hair, 2.6 * s);
  }
  // eyes with catchlights, brows, nose, smile, cheeks
  const eyeY = headY + 1 * s;
  for (const dx of [-7, 7]) {
    ctx.fillStyle = '#2a1a12';
    ctx.beginPath();
    ctx.ellipse(x + dx * s, eyeY, 2.6 * s, 3.4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x + dx * s + 1 * s, eyeY - 1.4 * s, 1.1 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  strokeLine(ctx, x - 11 * s, eyeY - 7 * s, x - 4 * s, eyeY - 8 * s, hair, 2.2 * s);
  strokeLine(ctx, x + 4 * s, eyeY - 8 * s, x + 11 * s, eyeY - 7 * s, hair, 2.2 * s);
  strokeLine(ctx, x + 1 * s, eyeY + 3 * s, x - 1 * s, eyeY + 8 * s, 'rgba(120,70,40,0.8)', 2 * s);
  ctx.strokeStyle = '#7a3a26';
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, headY + 8 * s, 7 * s, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.fillStyle = 'rgba(244,130,110,0.55)';
  for (const dx of [-13, 13]) {
    ctx.beginPath();
    ctx.ellipse(x + dx * s, headY + 8 * s, 4.5 * s, 3 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (o.beard) {
    const b = poly([
      [x - 14 * s, headY + 10 * s], [x + 14 * s, headY + 10 * s],
      [x + 6 * s, headY + 34 * s], [x - 6 * s, headY + 34 * s],
    ]);
    inked(ctx, b, o.beard, 2.4 * s);
  }
  return { handA, handB, headY, hipY };
}

export function cat(ctx, x, y, s, fur, flip = 1) {
  softShadow(ctx, x, y + 3 * s, 24 * s, 6 * s);
  const body = blob(x, y - 14 * s, 24 * s, 15 * s);
  inked(ctx, body, fur, 2.6 * s);
  celShade(ctx, body, 'rgba(0,0,0,0.14)', x - 24 * s, y - 29 * s, 48 * s, 30 * s, flip);
  const head = blob(x + 22 * s * flip, y - 26 * s, 13 * s, 12 * s);
  inked(ctx, head, fur, 2.6 * s);
  for (const dx of [-8, 6]) {
    inked(ctx, poly([
      [x + (22 + dx) * s * flip, y - 36 * s],
      [x + (26 + dx) * s * flip, y - 48 * s],
      [x + (30 + dx) * s * flip, y - 35 * s],
    ]), fur, 2.2 * s);
  }
  // tail curl
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22 * s * flip, y - 16 * s);
  ctx.quadraticCurveTo(x - 40 * s * flip, y - 34 * s, x - 30 * s * flip, y - 46 * s);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8 * s;
  ctx.stroke();
  // face
  ctx.fillStyle = '#2a1a12';
  for (const dx of [-5, 5]) {
    ctx.beginPath();
    ctx.arc(x + (22 + dx) * s * flip, y - 27 * s, 2 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#e2708a';
  ctx.beginPath();
  ctx.arc(x + 22 * s * flip, y - 21 * s, 2.4 * s, 0, Math.PI * 2);
  ctx.fill();
  for (const dx of [-14, 14]) inked(ctx, blob(x + dx * s, y - 3 * s, 8 * s, 5 * s), fur, 2.2 * s);
}

export function dog(ctx, x, y, s, fur, flip = 1) {
  softShadow(ctx, x, y + 3 * s, 28 * s, 6 * s);
  for (const dx of [-18, 16]) {
    inked(ctx, box(x + dx * s - 5 * s, y - 24 * s, 10 * s, 24 * s, 4 * s), fur, 2.4 * s);
  }
  const body = blob(x, y - 32 * s, 30 * s, 18 * s);
  inked(ctx, body, fur, 2.6 * s);
  celShade(ctx, body, 'rgba(0,0,0,0.14)', x - 30 * s, y - 50 * s, 60 * s, 36 * s, flip);
  const head = blob(x + 32 * s * flip, y - 46 * s, 15 * s, 14 * s);
  inked(ctx, head, fur, 2.6 * s);
  inked(ctx, blob(x + 24 * s * flip, y - 40 * s, 7 * s, 13 * s), 'rgba(0,0,0,0.22)', 2 * s);
  inked(ctx, blob(x + 44 * s * flip, y - 40 * s, 9 * s, 7 * s), fur, 2.4 * s);
  ctx.fillStyle = '#2a1a12';
  ctx.beginPath();
  ctx.arc(x + 51 * s * flip, y - 42 * s, 3.4 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 34 * s * flip, y - 50 * s, 2.6 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x + 35 * s * flip, y - 51 * s, 1 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 28 * s * flip, y - 40 * s);
  ctx.quadraticCurveTo(x - 46 * s * flip, y - 58 * s, x - 38 * s * flip, y - 66 * s);
  ctx.stroke();
  // collar
  strokeLine(ctx, x + 22 * s * flip, y - 34 * s, x + 36 * s * flip, y - 36 * s, '#e2543e', 6 * s);
}

export function bird(ctx, x, y, s, color, flip = 1) {
  const body = blob(x, y, 15 * s, 11 * s);
  inked(ctx, body, color, 2.4 * s);
  celShade(ctx, body, 'rgba(0,0,0,0.15)', x - 15 * s, y - 11 * s, 30 * s, 22 * s, flip);
  inked(ctx, blob(x + 13 * s * flip, y - 8 * s, 8 * s, 8 * s), color, 2.4 * s);
  inked(ctx, poly([
    [x + 20 * s * flip, y - 9 * s], [x + 30 * s * flip, y - 6 * s], [x + 20 * s * flip, y - 4 * s],
  ]), '#f2a03d', 2 * s);
  ctx.fillStyle = '#2a1a12';
  ctx.beginPath();
  ctx.arc(x + 15 * s * flip, y - 10 * s, 2 * s, 0, Math.PI * 2);
  ctx.fill();
  inked(ctx, blob(x - 3 * s, y - 2 * s, 10 * s, 6 * s), 'rgba(255,255,255,0.35)', 2 * s);
  strokeLine(ctx, x - 3 * s, y + 10 * s, x - 3 * s, y + 17 * s, '#c97a2e', 2.4 * s);
  strokeLine(ctx, x + 4 * s, y + 10 * s, x + 4 * s, y + 17 * s, '#c97a2e', 2.4 * s);
}
