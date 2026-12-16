// Canvas painting primitives shared by every scene painter.
export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
}
export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
export function ring(ctx, x, y, r, stroke, width = 3) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke();
}
export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
export function text(ctx, value, x, y, size, fill, align = 'center', weight = '700') {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}
export function star(ctx, x, y, r, fill, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const ang = (Math.PI / points) * i - Math.PI / 2;
    const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function leaf(ctx, x, y, size, fill, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.8, 0, 0, size);
  ctx.quadraticCurveTo(-size * 0.8, 0, 0, -size);
  ctx.fillStyle = fill; ctx.fill();
  line(ctx, 0, -size, 0, size, 'rgba(0,0,0,0.18)', 1.5);
  ctx.restore();
}
export function flower(ctx, x, y, r, petal, centre) {
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI / 3) * i;
    circle(ctx, x + Math.cos(ang) * r, y + Math.sin(ang) * r, r * 0.72, petal);
  }
  circle(ctx, x, y, r * 0.62, centre);
}
export function gradientSky(ctx, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
export function cat(ctx, x, y, body, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ellipse(ctx, 0, 8, 24, 13, body);
  circle(ctx, -18, -4, 12, body);
  poly(ctx, [[-28, -12], [-24, -24], [-16, -14]], body);
  poly(ctx, [[-14, -14], [-8, -24], [-4, -12]], body);
  circle(ctx, -21, -5, 2, '#222'); circle(ctx, -13, -5, 2, '#222');
  ctx.beginPath(); ctx.arc(24, 4, 13, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = body; ctx.lineWidth = 6; ctx.stroke();
  ctx.restore();
}
export function bird(ctx, x, y, body, wing, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ellipse(ctx, 0, 0, 20, 13, body, -0.25);
  circle(ctx, 17, -9, 9, body);
  poly(ctx, [[25, -11], [36, -7], [25, -4]], '#e8a13a');
  circle(ctx, 19, -11, 2.2, '#1c1c1c');
  ellipse(ctx, -2, -2, 13, 7, wing, -0.5);
  poly(ctx, [[-18, 2], [-34, -6], [-30, 8]], wing);
  ctx.restore();
}
