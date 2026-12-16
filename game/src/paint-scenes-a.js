// Scene painters, first half: bakery, coral observatory, night train.
// Each takes (ctx, alt): alt=false paints the original, alt=true the twin
// with its twelve differences. Panel space is 560 x 400.
import { rect, roundRect, circle, ring, ellipse, poly, line, text, star, leaf, flower, gradientSky, cat, bird } from './paint.js';
import { mulberry32 } from './rng.js';

export function paintBakery(ctx, alt) {
  gradientSky(ctx, 560, 400, '#f9e3ba', '#f3c98b');
  rect(ctx, 0, 300, 560, 100, '#9a5a33');
  for (let i = 0; i < 8; i++) line(ctx, i * 80, 300, i * 80 - 30, 400, 'rgba(0,0,0,0.15)', 3);
  // striped awning
  for (let i = 0; i < 14; i++) poly(ctx, [[i * 40, 66], [i * 40 + 20, 66], [i * 40 + 28, 96], [i * 40 + 8, 96]], i % 2 ? '#c94f30' : '#f6ead2');
  roundRect(ctx, 172, 18, 240, 52, 10, '#5d3418');
  text(ctx, alt ? 'BAKFRY' : 'BAKERY', 292, 45, 34, '#ffd98a');
  star(ctx, 196, 44, 9, '#ffd98a'); star(ctx, 388, 44, 9, '#ffd98a');
  // wall clock
  circle(ctx, 78, 74, 30, '#fff6e0'); ring(ctx, 78, 74, 30, '#5d3418', 5);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circle(ctx, 78 + Math.sin(a) * 24, 74 - Math.cos(a) * 24, 2, '#5d3418'); }
  line(ctx, 78, 74, alt ? 92 : 78, alt ? 62 : 52, '#333', 4);
  line(ctx, 78, 74, alt ? 62 : 94, alt ? 86 : 82, '#333', 3);
  circle(ctx, 78, 74, 4, '#c94f30');
  // hanging lamp
  line(ctx, 372, 96, 372, 78, '#5d3418', 3);
  poly(ctx, [[352, 112], [392, 112], [380, 92], [364, 92]], '#2e6f6a');
  circle(ctx, 372, 116, 9, alt ? '#8a8a7a' : '#ffe28a');
  if (!alt) { ctx.globalAlpha = 0.25; circle(ctx, 372, 116, 26, '#ffe28a'); ctx.globalAlpha = 1; }
  // shelves with jars and loaves
  rect(ctx, 40, 214, 300, 10, '#6e3f1d'); rect(ctx, 40, 168, 300, 10, '#6e3f1d');
  const jarCols = ['#d96c4a', '#e8b64c', '#7fa653', '#b5546e'];
  jarCols.forEach((c, i) => {
    const x = 66 + i * 52;
    roundRect(ctx, x, 182, 34, 32, 6, c);
    rect(ctx, x + 3, 176, 28, 8, i === 0 && alt ? '#2e6f6a' : '#5d3418');
  });
  // jar diff is at 92,188: first jar centre
  for (let i = 0; i < 4; i++) {
    const x = 196 + i * 40;
    if (alt && i === 1) continue;
    ellipse(ctx, x, 196, 19, 12, '#d99a4e');
    line(ctx, x - 10, 190, x - 4, 198, '#a96a28', 2); line(ctx, x + 2, 188, x + 8, 197, '#a96a28', 2);
  }
  // menu board
  roundRect(ctx, 132, 112, 88, 62, 6, '#33413a');
  text(ctx, 'MENU', 176, 126, 15, '#f6ead2');
  text(ctx, alt ? 'tart  9' : 'tart  6', 176, 146, 14, '#ffd98a');
  text(ctx, 'bun   3', 176, 164, 14, '#f6ead2');
  // portrait of the founder
  roundRect(ctx, 416, 100, 72, 76, 6, '#5d3418');
  rect(ctx, 424, 108, 56, 60, '#e8d5ae');
  circle(ctx, 452, 132, 17, '#e8b58a');
  poly(ctx, [[432, 122], [472, 122], [464, 104], [440, 104]], '#fff6e0');
  circle(ctx, 446, 130, 2.4, '#333'); circle(ctx, 458, 130, 2.4, '#333');
  if (alt) { ellipse(ctx, 452, 143, 13, 4, '#4a2c14'); }
  else line(ctx, 444, 143, 460, 143, '#8a4a2a', 3);
  poly(ctx, [[430, 168], [474, 168], [464, 150], [440, 150]], '#2e6f6a');
  // window plant
  roundRect(ctx, 498, 216, 40, 30, 4, '#b5541e');
  for (let i = 0; i < 5; i++) leaf(ctx, 502 + i * 8, 202 - (i % 2) * 10, 13, '#4a7d3a', (i - 2) * 0.5);
  flower(ctx, 506, 190, 7, alt ? '#7a5fd0' : '#e86a8a', '#ffd98a');
  flower(ctx, 528, 196, 7, alt ? '#7a5fd0' : '#e86a8a', '#ffd98a');
  flower(ctx, 517, 178, 6, alt ? '#7a5fd0' : '#e86a8a', '#ffd98a');
  // counter
  rect(ctx, 30, 286, 500, 16, '#6e3f1d'); rect(ctx, 44, 302, 472, 44, '#8a5527');
  for (let i = 0; i < 6; i++) rect(ctx, 66 + i * 78, 312, 56, 24, 'rgba(0,0,0,0.14)');
  // croissant tray
  ellipse(ctx, 150, 284, 62, 12, '#c9ccd4');
  const cro = alt ? 4 : 5;
  for (let i = 0; i < cro; i++) {
    const x = 112 + i * 20, y = 268 - (i % 2) * 8;
    ellipse(ctx, x, y, 15, 9, '#d98a3a', -0.4);
    line(ctx, x - 8, y - 6, x + 6, y + 5, '#a96a28', 2);
  }
  // tiered cake with cherry
  ellipse(ctx, 306, 286, 54, 10, '#c9ccd4');
  roundRect(ctx, 268, 256, 76, 28, 6, '#f2a7bb');
  roundRect(ctx, 280, 234, 52, 24, 6, '#fff0f4');
  for (let i = 0; i < 6; i++) circle(ctx, 276 + i * 13, 258, 5, '#fff0f4');
  circle(ctx, alt ? 328 : 306, 226, 9, '#c22e3e');
  line(ctx, alt ? 328 : 306, 218, (alt ? 328 : 306) + 6, 208, '#4a7d3a', 2.5);
  // cat on counter
  if (!alt) cat(ctx, 462, 262, '#e08a3c', 1.05);
  else { ellipse(ctx, 462, 282, 30, 6, 'rgba(0,0,0,0.12)'); }
  // rug
  ellipse(ctx, 282, 362, 150, 30, alt ? '#2e6f6a' : '#a03a4a');
  ellipse(ctx, 282, 362, 112, 21, alt ? '#e8b64c' : '#f0d9a8');
  ellipse(ctx, 282, 362, 70, 13, alt ? '#2e6f6a' : '#a03a4a');
  for (let i = 0; i < 7; i++) star(ctx, 196 + i * 29, 362, 6, '#fff6e0');
  bird(ctx, 120, 40, '#7fa6c9', '#4a6f96', 0.8);
}

export function paintCoral(ctx, alt) {
  gradientSky(ctx, 560, 400, '#0a3d56', '#12708c');
  const rand = mulberry32(42);
  for (let i = 0; i < 60; i++) circle(ctx, rand() * 560, rand() * 360, 1.6, 'rgba(255,255,255,0.35)');
  // light rays
  ctx.globalAlpha = 0.10;
  poly(ctx, [[80, 0], [170, 0], [260, 400], [120, 400]], '#bfefff');
  poly(ctx, [[330, 0], [400, 0], [520, 400], [420, 400]], '#bfefff');
  ctx.globalAlpha = 1;
  rect(ctx, 0, 352, 560, 48, '#d9c08a');
  for (let i = 0; i < 20; i++) ellipse(ctx, 20 + i * 28, 372 + (i % 3) * 8, 12, 5, '#c4a96e');
  // observatory dome
  ctx.beginPath(); ctx.arc(282, 356, 190, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = 'rgba(170,225,245,0.20)'; ctx.fill();
  ctx.strokeStyle = '#d9b45c'; ctx.lineWidth = 6; ctx.stroke();
  line(ctx, 282, 166, 282, 356, 'rgba(217,180,92,0.6)', 4);
  line(ctx, 150, 222, 414, 222, 'rgba(217,180,92,0.6)', 4);
  roundRect(ctx, 212, 22, 140, 52, 12, '#0a2e40');
  text(ctx, alt ? 'DEPTH 60m' : 'DEPTH 40m', 282, 49, 24, '#8fe3ff');
  // fish school
  const fishCol = alt ? '#c95fd0' : '#ffb03a';
  [[86, 84], [124, 104], [96, 124], [150, 82], [140, 126]].forEach(([x, y], i) => {
    ellipse(ctx, x, y, 20, 10, fishCol);
    poly(ctx, [[x - 18, y], [x - 32, y - 10], [x - 32, y + 10]], fishCol);
    circle(ctx, x + 11, y - 2, 2.6, '#123');
    line(ctx, x + 2, y - 9, x + 2, y + 9, 'rgba(0,0,0,0.25)', 3);
    if (i === 0) star(ctx, x - 2, y, 5, '#fff3c9');
  });
  // submarine
  ellipse(ctx, 452, 74, 56, 24, '#e8b64c');
  rect(ctx, 432, 44, 34, 16, '#c98f2e');
  line(ctx, 449, 44, 449, 30, '#c98f2e', 5); line(ctx, 449, 30, 464, 30, '#c98f2e', 5);
  [424, 452, 480].forEach((x) => { circle(ctx, x, 74, 10, '#bfefff'); ring(ctx, x, 74, 10, '#8a6420', 3); });
  circle(ctx, 506, 78, 7, alt ? '#6a6a5a' : '#fff3a0');
  if (!alt) { ctx.globalAlpha = 0.3; poly(ctx, [[512, 78], [556, 58], [556, 100]], '#fff3a0'); ctx.globalAlpha = 1; }
  poly(ctx, [[398, 74], [382, 58], [382, 90]], '#c98f2e');
  // turtle
  if (!alt) {
    ellipse(ctx, 428, 150, 34, 20, '#4a8a5a');
    ellipse(ctx, 428, 146, 24, 14, '#6fae7a');
    circle(ctx, 466, 144, 10, '#6fae7a'); circle(ctx, 469, 141, 2.4, '#123');
    ellipse(ctx, 404, 166, 12, 6, '#4a8a5a', 0.6); ellipse(ctx, 452, 166, 12, 6, '#4a8a5a', -0.6);
    star(ctx, 428, 146, 8, '#2e6f45');
  }
  // diver
  circle(ctx, 204, 168, 20, '#d9b45c'); circle(ctx, 204, 168, 13, '#bfefff');
  circle(ctx, 200, 166, 2.6, '#123'); circle(ctx, 209, 166, 2.6, '#123');
  roundRect(ctx, 186, 188, 36, 44, 12, '#2e6f8a');
  rect(ctx, 216, 192, 14, 38, '#c9ccd4');
  line(ctx, 192, 232, 178, 262, '#2e6f8a', 11); line(ctx, 216, 232, 234, 258, '#2e6f8a', 11);
  poly(ctx, [[168, 262], [188, 266], [172, 276]], '#e8b64c');
  poly(ctx, [[226, 258], [246, 252], [240, 268]], '#e8b64c');
  circle(ctx, 226, 176, 7, alt ? '#ff5c5c' : '#fff3a0');
  // bubbles
  const bubbles = alt ? [[356, 120], [348, 170]] : [[356, 104], [344, 136], [358, 168], [346, 196]];
  bubbles.forEach(([x, y], i) => { ring(ctx, x, y, 8 + i * 2, 'rgba(220,245,255,0.85)', 2.5); circle(ctx, x - 3, y - 3, 2.5, 'rgba(255,255,255,0.9)'); });
  // starfish on dome glass
  if (alt) star(ctx, 510, 206, 20, '#ff8a5c');
  else star(ctx, 510, 206, 7, 'rgba(255,255,255,0.25)');
  // coral
  const coralCol = alt ? '#5c8aff' : '#ff7a6e';
  [[70, 352, 70], [96, 352, 96], [122, 352, 58]].forEach(([x, y, h]) => {
    line(ctx, x, y, x - 8, y - h, coralCol, 13);
    line(ctx, x - 6, y - h * 0.6, x - 26, y - h * 0.85, coralCol, 9);
    line(ctx, x - 7, y - h * 0.75, x + 12, y - h, coralCol, 9);
    circle(ctx, x - 8, y - h, 8, coralCol);
  });
  // anemone
  for (let i = 0; i < 9; i++) {
    const x = 168 + i * 7;
    line(ctx, x, 356, x + (i - 4) * 3, 322, alt ? '#ffd23a' : '#c95fd0', 5);
    circle(ctx, x + (i - 4) * 3, 320, 5, alt ? '#ff8a5c' : '#ff9ad5');
  }
  ellipse(ctx, 196, 358, 34, 10, '#8a4a8a');
  // treasure chest
  roundRect(ctx, 262, 330, 80, 34, 6, '#7a4a21');
  if (alt) {
    poly(ctx, [[262, 330], [342, 330], [330, 302], [274, 302]], '#96602c');
    for (let i = 0; i < 7; i++) circle(ctx, 278 + i * 9, 326 - (i % 2) * 6, 7, '#ffd23a');
    star(ctx, 302, 312, 8, '#fff3a0');
  } else {
    ctx.beginPath(); ctx.arc(302, 332, 40, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#96602c'; ctx.fill();
  }
  rect(ctx, 296, 326, 12, 20, '#d9b45c'); circle(ctx, 302, 336, 4, '#5d3418');
  // clam with pearl
  ellipse(ctx, 398, 364, 34, 14, '#e8a7c3');
  ctx.beginPath(); ctx.arc(398, 362, 32, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath();
  ctx.fillStyle = '#f2c4d8'; ctx.fill();
  if (!alt) { circle(ctx, 398, 350, 11, '#fff6fb'); circle(ctx, 394, 346, 3.5, '#ffffff'); }
  // octopus
  circle(ctx, 492, 300, 26, '#b5546e');
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.arc(468 + i * 12, 330, 10, Math.PI, 0);
    ctx.strokeStyle = '#b5546e'; ctx.lineWidth = 8; ctx.stroke();
  }
  circle(ctx, 483, 296, 3.4, '#221'); circle(ctx, 501, 296, 3.4, '#221');
  ellipse(ctx, 492, 308, 7, 4, '#7a2e45');
  if (!alt) { rect(ctx, 470, 268, 44, 8, '#2e2e4a'); rect(ctx, 480, 242, 24, 28, '#2e2e4a'); rect(ctx, 480, 262, 24, 6, '#e8b64c'); }
  // seaweed + shells
  for (let i = 0; i < 6; i++) line(ctx, 30 + i * 90, 392, 22 + i * 90, 356, '#2e7d5a', 6);
  star(ctx, 250, 380, 10, '#ffb03a'); star(ctx, 520, 384, 9, '#ff8a5c');
}

export function paintTrain(ctx, alt) {
  gradientSky(ctx, 560, 400, '#141a38', '#2c3560');
  const rand = mulberry32(7);
  for (let i = 0; i < 70; i++) circle(ctx, rand() * 560, rand() * 170, 1.7, 'rgba(255,255,255,0.8)');
  // constellation
  const cons = alt ? [[216, 44], [246, 66], [276, 48], [302, 74]] : [[216, 66], [246, 44], [276, 66], [302, 44]];
  for (let i = 0; i < cons.length - 1; i++) line(ctx, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(255,240,190,0.7)', 2);
  cons.forEach(([x, y]) => star(ctx, x, y, 7, '#fff0be'));
  // moon
  circle(ctx, 500, 58, 27, '#f6ead2');
  if (alt) circle(ctx, 486, 50, 23, '#1d2447');
  circle(ctx, 492, 66, 5, '#ddd0ae'); circle(ctx, 510, 48, 4, '#ddd0ae');
  // distant hills + station roof
  poly(ctx, [[0, 210], [110, 150], [230, 210]], '#232c52');
  poly(ctx, [[330, 210], [460, 140], [560, 210]], '#232c52');
  rect(ctx, 330, 96, 200, 12, '#4a3560');
  for (let i = 0; i < 5; i++) rect(ctx, 344 + i * 42, 108, 8, 70, '#3a2a4e');
  // station clock
  circle(ctx, 404, 128, 24, '#f6ead2'); ring(ctx, 404, 128, 24, '#e8b64c', 4);
  line(ctx, 404, 128, alt ? 418 : 404, alt ? 140 : 110, '#333', 3.5);
  line(ctx, 404, 128, alt ? 392 : 416, alt ? 118 : 134, '#333', 3);
  // platform lamp
  line(ctx, 66, 250, 66, 150, '#2a2a3a', 6);
  circle(ctx, 66, 140, 13, alt ? '#5a5a6a' : '#ffe28a');
  if (!alt) { ctx.globalAlpha = 0.22; circle(ctx, 66, 140, 34, '#ffe28a'); ctx.globalAlpha = 1; }
  poly(ctx, [[50, 132], [82, 132], [74, 118], [58, 118]], '#2a2a3a');
  // steam
  const puffs = alt ? [[150, 104, 20], [186, 84, 26], [228, 96, 18]] : [[146, 98, 17], [178, 76, 24], [216, 62, 19], [250, 78, 13]];
  puffs.forEach(([x, y, r]) => { circle(ctx, x, y, r, 'rgba(240,242,250,0.92)'); circle(ctx, x + r * 0.6, y + 6, r * 0.7, 'rgba(240,242,250,0.8)'); });
  // locomotive
  roundRect(ctx, 44, 214, 190, 66, 14, '#37505e');
  rect(ctx, 44, 214, 190, 16, '#c94f30');
  rect(ctx, 120, 140, 26, 78, '#2a2a3a'); rect(ctx, 112, 132, 42, 14, '#2a2a3a');
  roundRect(ctx, 196, 164, 62, 116, 8, '#2e4450');
  roundRect(ctx, 208, 178, 38, 36, 6, '#ffe9a8');
  circle(ctx, 227, 196, 11, '#e8b58a'); poly(ctx, [[212, 188], [242, 188], [236, 176], [218, 176]], '#2a2a3a');
  text(ctx, alt ? '7' : '3', 108, 262, 40, '#ffd98a');
  circle(ctx, 56, 246, 10, alt ? '#8a8a7a' : '#fff3a0');
  [86, 150, 218].forEach((x, i) => {
    circle(ctx, x, 292, i === 2 ? 24 : 19, '#22222e'); ring(ctx, x, 292, i === 2 ? 24 : 19, '#c94f30', 5);
    circle(ctx, x, 292, 6, '#c9ccd4');
  });
  // carriage
  roundRect(ctx, 272, 178, 248, 102, 10, '#6e3a4e');
  rect(ctx, 272, 178, 248, 14, '#e8b64c');
  text(ctx, 'NIGHT MAIL', 396, 206, 19, '#f6ead2');
  [110, 190, 300, 368].forEach((off, i) => {
    const x = 272 + off - 60;
    if (i === 3) return;
    roundRect(ctx, x, 222, 44, 40, 6, '#ffe9a8');
  });
  // passenger in first carriage window (150,196 is on cab side; draw window figure there)
  roundRect(ctx, 128, 172, 44, 48, 6, '#ffe9a8');
  if (!alt) {
    circle(ctx, 150, 192, 12, '#8a5a3a');
    poly(ctx, [[132, 184], [168, 184], [160, 170], [140, 170]], '#c94f30');
    circle(ctx, 146, 191, 2.2, '#221'); circle(ctx, 155, 191, 2.2, '#221');
    ellipse(ctx, 150, 214, 15, 9, '#2e6f6a');
  } else {
    line(ctx, 132, 220, 168, 176, 'rgba(120,90,40,0.5)', 3);
  }
  // carriage door
  if (alt) {
    poly(ctx, [[448, 222], [496, 234], [496, 288], [448, 280]], '#4e2838');
    rect(ctx, 448, 222, 44, 58, '#2a1a24');
    circle(ctx, 470, 248, 10, '#ffe9a8');
  } else {
    roundRect(ctx, 448, 222, 44, 58, 6, '#59303f');
    roundRect(ctx, 456, 230, 28, 24, 5, '#ffe9a8');
    circle(ctx, 486, 262, 4, '#e8b64c');
  }
  [320, 420, 492].forEach((x) => { circle(ctx, x, 292, 18, '#22222e'); ring(ctx, x, 292, 18, '#c94f30', 5); circle(ctx, x, 292, 5, '#c9ccd4'); });
  // signal
  line(ctx, 522, 300, 522, 224, '#2a2a3a', 6);
  roundRect(ctx, 506, 196, 32, 56, 8, '#22222e');
  circle(ctx, 522, 212, 9, alt ? '#5a2a2a' : '#ff5c5c');
  circle(ctx, 522, 236, 9, alt ? '#4ade80' : '#2a4a34');
  // tracks + platform
  rect(ctx, 0, 308, 560, 92, '#3a3450');
  rect(ctx, 0, 308, 560, 10, '#8a7a5c');
  for (let i = 0; i < 14; i++) rect(ctx, 8 + i * 40, 316, 26, 8, '#5d4a33');
  line(ctx, 0, 314, 560, 314, '#c9ccd4', 3);
  // mail sacks
  const sacks = alt ? 2 : 3;
  for (let i = 0; i < sacks; i++) {
    const x = 262 + i * 38, y = 330;
    ellipse(ctx, x, y, 22, 20, '#c9a86a');
    poly(ctx, [[x - 8, y - 18], [x + 8, y - 18], [x, y - 30]], '#a98a52');
    text(ctx, '✉', x, y + 2, 17, '#7a5a2a');
  }
  // suitcase
  roundRect(ctx, 362, 302, 60, 42, 8, alt ? '#2e6f6a' : '#b5541e');
  rect(ctx, 362, 318, 60, 6, 'rgba(0,0,0,0.25)');
  rect(ctx, 380, 290, 24, 14, 'rgba(0,0,0,0)');
  ring(ctx, 392, 300, 11, '#5d3418', 4);
  star(ctx, 380, 332, 7, '#ffd98a'); circle(ctx, 406, 332, 6, '#f6ead2');
  // platform cat
  if (alt) cat(ctx, 492, 340, '#3a3a4e', 0.95);
  else { roundRect(ctx, 468, 326, 48, 30, 6, '#7a5a3a'); text(ctx, 'POST', 492, 342, 13, '#f6ead2'); }
}
