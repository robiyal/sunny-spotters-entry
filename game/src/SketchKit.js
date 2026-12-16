// SketchKit — shared cartoon ink helpers for the bright-volume scenes.
// Every shape is a Path2D with a dark warm outline and a two-tone cel wash:
// flat base colour (alpha 1.0) plus a darker shade band clipped inside the
// same path, so objects read solid at 300px instead of flat icons.

export const INK = '#4a2c20';

export function inked(ctx, path, fill, width = 3) {
  ctx.fillStyle = fill;
  ctx.fill(path);
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke(path);
}

export function celShade(ctx, path, shade, x, y, w, h, side = 1) {
  ctx.save();
  ctx.clip(path);
  ctx.fillStyle = shade;
  const band = w * 0.34;
  if (side > 0) ctx.fillRect(x + w - band, y, band, h);
  else ctx.fillRect(x, y, band, h);
  ctx.restore();
}

export function blob(x, y, rx, ry) {
  const p = new Path2D();
  p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  return p;
}

export function box(x, y, w, h, r = 8) {
  const p = new Path2D();
  p.roundRect(x, y, w, h, r);
  return p;
}

export function poly(points) {
  const p = new Path2D();
  p.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) p.lineTo(points[i][0], points[i][1]);
  p.closePath();
  return p;
}

export function strokeLine(ctx, x1, y1, x2, y2, color, width = 4) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function inkLine(ctx, x1, y1, x2, y2, width = 3) {
  strokeLine(ctx, x1, y1, x2, y2, INK, width);
}

export function softShadow(ctx, x, y, rx, ry) {
  ctx.fillStyle = 'rgba(90,50,20,0.18)';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function label(ctx, text, x, y, size, color, align = 'center') {
  ctx.fillStyle = color;
  ctx.font = '800 ' + size + 'px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
