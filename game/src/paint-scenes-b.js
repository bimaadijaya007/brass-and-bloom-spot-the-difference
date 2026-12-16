// Scene painters, second half: icebound library, sky greenhouse,
// volcano post office. Same contract as paint-scenes-a.js.
import { rect, roundRect, circle, ring, ellipse, poly, line, text, star, leaf, flower, gradientSky, cat, bird } from './paint.js';
import { mulberry32 } from './rng.js';

export function paintLibrary(ctx, alt) {
  gradientSky(ctx, 560, 400, '#e8f1f6', '#c9dde8');
  rect(ctx, 0, 330, 560, 70, '#8a6a4a');
  for (let i = 0; i < 7; i++) line(ctx, i * 90, 330, i * 90 - 24, 400, 'rgba(0,0,0,0.16)', 3);
  // icicles along the top beam
  rect(ctx, 0, 0, 560, 22, '#6e4a2a');
  const icicles = alt ? 5 : 8;
  for (let i = 0; i < icicles; i++) {
    const x = 330 + i * 20;
    poly(ctx, [[x, 22], [x + 12, 22], [x + 6, 22 + 26 + (i % 3) * 10]], '#bfe6f5');
  }
  // bookshelves
  const shelfCols = ['#a03a4a', '#2e6f6a', '#e8b64c', '#4a5fa5', '#7a4a8a', '#c96a2e'];
  [118, 196].forEach((sy, row) => {
    rect(ctx, 116, sy + 62, 300, 9, '#6e4a2a');
    let x = 124;
    const rand = mulberry32(11 + row);
    while (x < 396) {
      const w = 13 + rand() * 9, h = 42 + rand() * 18;
      const isGap = row === 0 && x > 240 && x < 272;
      if (!(alt && isGap)) {
        rect(ctx, x, sy + 62 - h, w, h, shelfCols[Math.floor(rand() * shelfCols.length)]);
        rect(ctx, x + 2, sy + 66 - h, w - 4, 4, 'rgba(255,240,200,0.7)');
      }
      x += w + 3;
    }
  });
  // portrait
  roundRect(ctx, 140, 44, 72, 80, 6, '#8a6420');
  rect(ctx, 148, 52, 56, 64, '#d8c9a8');
  circle(ctx, 176, 80, 18, '#c98a5a');
  ellipse(ctx, 176, 64, 20, 9, '#4a4a5a');
  circle(ctx, 169, 78, 2.6, '#221'); circle(ctx, 183, 78, 2.6, '#221');
  if (!alt) ellipse(ctx, 176, 92, 14, 4.5, '#3a3a3a');
  else line(ctx, 168, 92, 184, 92, '#7a4a2a', 3);
  poly(ctx, [[152, 116], [200, 116], [190, 98], [162, 98]], '#33415e');
  // grandfather clock with pendulum
  roundRect(ctx, 36, 84, 68, 220, 10, '#5d3a1e');
  circle(ctx, 70, 122, 26, '#f6ead2'); ring(ctx, 70, 122, 26, '#e8b64c', 4);
  line(ctx, 70, 122, 70, 104, '#333', 3.5); line(ctx, 70, 122, 84, 130, '#333', 3);
  rect(ctx, 50, 160, 40, 110, '#3a2612');
  const swing = alt ? 18 : -18;
  line(ctx, 70, 168, 70 + swing, 240, '#c9a86a', 3);
  circle(ctx, 70 + swing, 248, 11, '#e8b64c');
  // owl on a perch
  line(ctx, 420, 150, 516, 150, '#6e4a2a', 7);
  ellipse(ctx, 464, 116, 27, 32, '#8a6a4a');
  ellipse(ctx, 464, 126, 17, 21, '#e8d5ae');
  poly(ctx, [[442, 92], [450, 74], [458, 90]], '#8a6a4a');
  poly(ctx, [[470, 90], [478, 74], [486, 92]], '#8a6a4a');
  if (alt) {
    circle(ctx, 453, 108, 8, '#fff'); circle(ctx, 475, 108, 8, '#fff');
    circle(ctx, 453, 108, 3.6, '#221'); circle(ctx, 475, 108, 3.6, '#221');
  } else {
    line(ctx, 446, 108, 460, 108, '#4a341e', 3.5);
    line(ctx, 468, 108, 482, 108, '#4a341e', 3.5);
  }
  poly(ctx, [[458, 116], [470, 116], [464, 124]], '#e8a13a');
  line(ctx, 452, 148, 452, 156, '#e8a13a', 4); line(ctx, 476, 148, 476, 156, '#e8a13a', 4);
  // window with snowman
  roundRect(ctx, 478, 158, 64, 84, 8, '#6e4a2a');
  rect(ctx, 486, 166, 48, 68, '#cfe8f5');
  line(ctx, 510, 166, 510, 234, '#6e4a2a', 4);
  circle(ctx, 510, 216, 15, '#ffffff'); circle(ctx, 510, 192, 11, '#ffffff');
  circle(ctx, 506, 190, 2, '#221'); circle(ctx, 514, 190, 2, '#221');
  poly(ctx, [[510, 194], [522, 197], [510, 199]], '#e86a2e');
  if (alt) { rect(ctx, 498, 200, 24, 7, '#c22e3e'); rect(ctx, 516, 204, 7, 16, '#c22e3e'); }
  // globe
  circle(ctx, 162, 232, 34, '#7ab5d9');
  if (alt) {
    ellipse(ctx, 150, 220, 15, 10, '#7fa653', 0.5);
    ellipse(ctx, 176, 248, 12, 8, '#7fa653', -0.4);
  } else {
    ellipse(ctx, 176, 218, 14, 9, '#e8c96a', -0.5);
    ellipse(ctx, 148, 250, 13, 8, '#e8c96a', 0.4);
  }
  ctx.beginPath(); ctx.arc(162, 232, 38, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = '#8a6420'; ctx.lineWidth = 4; ctx.stroke();
  poly(ctx, [[146, 282], [178, 282], [168, 266], [156, 266]], '#5d3a1e');
  // ladder
  const lx = alt ? 368 : 326;
  line(ctx, lx, 300, lx + 26, 168, '#96602c', 7);
  line(ctx, lx + 34, 300, lx + 60, 168, '#96602c', 7);
  for (let i = 0; i < 5; i++) line(ctx, lx + 6 + i * 5, 282 - i * 26, lx + 40 + i * 5, 282 - i * 26, '#b57a3e', 5);
  // candles
  const candles = alt ? 2 : 3;
  rect(ctx, 404, 292, 76, 8, '#5d3a1e');
  for (let i = 0; i < candles; i++) {
    const x = 420 + i * 24;
    rect(ctx, x - 6, 258, 12, 34, '#f6ead2');
    ellipse(ctx, x, 250, 5, 9, '#ffb03a');
    circle(ctx, x, 252, 2.4, '#fff3a0');
  }
  // fireplace
  roundRect(ctx, 36, 268, 124, 96, 8, '#7a4a3a');
  rect(ctx, 28, 258, 140, 14, '#5d3a1e');
  rect(ctx, 56, 292, 84, 62, '#2a1a12');
  const flame = alt ? '#5c8aff' : '#ff8a3a';
  [[78, 336, 20], [98, 328, 27], [118, 336, 19]].forEach(([x, y, r]) => {
    poly(ctx, [[x - r * 0.6, y + 14], [x, y - r], [x + r * 0.6, y + 14]], flame);
    poly(ctx, [[x - r * 0.3, y + 14], [x, y - r * 0.45], [x + r * 0.3, y + 14]], alt ? '#bfe0ff' : '#ffd23a');
  });
  rect(ctx, 66, 348, 64, 9, '#4a2c14');
  // teapot table
  ellipse(ctx, 300, 338, 56, 10, '#6e4a2a');
  rect(ctx, 294, 338, 12, 34, '#5d3a1e');
  ellipse(ctx, 300, 316, 27, 19, '#2e6f6a');
  poly(ctx, [[274, 312], [254, 300], [272, 326]], '#2e6f6a');
  ctx.beginPath(); ctx.arc(330, 314, 12, -1.1, 1.1); ctx.strokeStyle = '#2e6f6a'; ctx.lineWidth = 6; ctx.stroke();
  circle(ctx, 300, 296, 6, '#e8b64c');
  if (!alt) {
    ctx.beginPath(); ctx.moveTo(262, 292);
    ctx.bezierCurveTo(252, 276, 272, 268, 262, 250);
    ctx.strokeStyle = 'rgba(120,140,160,0.8)'; ctx.lineWidth = 4; ctx.stroke();
  }
  circle(ctx, 352, 326, 11, '#f6ead2'); ellipse(ctx, 352, 322, 9, 4, '#8a4a21');
  // rug
  ellipse(ctx, 300, 370, 150, 26, alt ? '#33415e' : '#7a2e45');
  ellipse(ctx, 300, 370, 108, 18, alt ? '#e8d5ae' : '#e8b64c');
  for (let i = 0; i < 6; i++) star(ctx, 224 + i * 31, 370, 6, alt ? '#33415e' : '#7a2e45');
  cat(ctx, 486, 338, '#5a5a6e', 0.9);
}

export function paintGreenhouse(ctx, alt) {
  gradientSky(ctx, 560, 400, '#a8dcf0', '#e6f6e8');
  // rainbow
  const bands = alt
    ? ['#e86a6a', '#ffb03a', '#7a5fd0', '#4a9e6a', '#4a7fd0']
    : ['#e86a6a', '#ffb03a', '#ffd23a', '#4a9e6a', '#4a7fd0'];
  bands.forEach((c, i) => {
    ctx.beginPath(); ctx.arc(282, 210, 196 - i * 15, Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = c; ctx.lineWidth = 14; ctx.stroke();
  });
  // glass dome arcs
  ctx.globalAlpha = 0.35;
  [120, 190, 260].forEach((r) => {
    ctx.beginPath(); ctx.arc(282, 400, r + 90, Math.PI, 0);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
  });
  ctx.globalAlpha = 1;
  rect(ctx, 0, 330, 560, 70, '#5a9e5f');
  for (let i = 0; i < 24; i++) line(ctx, 14 + i * 23, 400, 20 + i * 23, 368, '#47854d', 3);
  // cloud (rain in twin)
  [[428, 78, 30], [458, 66, 36], [488, 80, 27]].forEach(([x, y, r]) =>
    circle(ctx, x, y, r, alt ? '#9ab3c4' : '#ffffff'));
  rect(ctx, 404, 78, 112, 24, alt ? '#9ab3c4' : '#ffffff');
  if (alt) for (let i = 0; i < 6; i++) line(ctx, 414 + i * 17, 112, 406 + i * 17, 134, '#4a7fd0', 3.5);
  // bird nest
  ellipse(ctx, 104, 108, 38, 15, '#8a5a33');
  for (let i = 0; i < 7; i++) line(ctx, 72 + i * 11, 104, 78 + i * 10, 118, '#6e4525', 3.5);
  const eggs = alt ? 2 : 3;
  for (let i = 0; i < eggs; i++) ellipse(ctx, 88 + i * 17, 94, 9, 12, '#bfe0f2');
  bird(ctx, 150, 66, '#e86a8a', '#b5446a', 0.85);
  line(ctx, 40, 122, 170, 112, '#6e4525', 8);
  // sign
  rect(ctx, 274, 178, 12, 66, '#6e4525');
  roundRect(ctx, 206, 134, 152, 48, 10, '#2e5a3a');
  text(ctx, alt ? 'BLOON' : 'BLOOM', 282, 159, 29, '#f6ead2');
  flower(ctx, 218, 158, 6, '#ffb03a', '#fff3a0'); flower(ctx, 346, 158, 6, '#ffb03a', '#fff3a0');
  // butterfly
  if (!alt) {
    ellipse(ctx, 348, 118, 15, 10, '#c95fd0', -0.6);
    ellipse(ctx, 376, 118, 15, 10, '#c95fd0', 0.6);
    ellipse(ctx, 350, 136, 11, 8, '#e89ad5', 0.6);
    ellipse(ctx, 374, 136, 11, 8, '#e89ad5', -0.6);
    ellipse(ctx, 362, 126, 4, 13, '#3a2a4e');
    line(ctx, 362, 114, 352, 100, '#3a2a4e', 2.5); line(ctx, 362, 114, 372, 100, '#3a2a4e', 2.5);
  }
  // beehive
  line(ctx, 508, 104, 508, 126, '#6e4525', 4);
  [0, 1, 2, 3].forEach((i) => {
    ellipse(ctx, 508, 140 + i * 15, 26 - Math.abs(i - 1.5) * 4, 11, i % 2 === (alt ? 1 : 0) ? '#e8b64c' : '#c98f2e');
  });
  circle(ctx, 508, 168, 7, '#5d3a1e');
  bird(ctx, 470, 130, '#ffd23a', '#c98f2e', 0.55);
  // sunflower
  line(ctx, 92, 330, 92, 232, '#2e7d4f', 7);
  leaf(ctx, 74, 292, 20, '#3a9e5f', -0.9); leaf(ctx, 112, 272, 18, '#3a9e5f', 0.9);
  const petals = alt ? 8 : 12;
  for (let i = 0; i < petals; i++) {
    const a = (Math.PI * 2 / petals) * i;
    ellipse(ctx, 92 + Math.cos(a) * 30, 206 + Math.sin(a) * 30, 15, 8, '#ffb03a', a);
  }
  circle(ctx, 92, 206, 24, '#6e4525');
  for (let i = 0; i < 9; i++) circle(ctx, 80 + (i % 3) * 12, 194 + Math.floor(i / 3) * 12, 3, '#4a2c14');
  // vine with flower
  ctx.beginPath(); ctx.moveTo(430, 330);
  ctx.bezierCurveTo(470, 290, 430, 262, 462, 226);
  ctx.strokeStyle = '#2e7d4f'; ctx.lineWidth = 6; ctx.stroke();
  leaf(ctx, 446, 286, 16, '#3a9e5f', -0.7); leaf(ctx, 452, 254, 15, '#3a9e5f', 0.7);
  if (alt) flower(ctx, 462, 222, 13, '#e86a8a', '#ffd23a');
  else circle(ctx, 462, 222, 9, '#7fa653');
  // tomato plant
  line(ctx, 204, 356, 204, 262, '#2e7d4f', 6);
  leaf(ctx, 176, 300, 19, '#3a9e5f', -1); leaf(ctx, 232, 286, 19, '#3a9e5f', 1);
  leaf(ctx, 186, 264, 16, '#3a9e5f', -0.6); leaf(ctx, 224, 322, 16, '#3a9e5f', 0.6);
  const tomatoes = alt ? 3 : 5;
  [[182, 292], [226, 304], [204, 272], [186, 326], [224, 338]].slice(0, tomatoes).forEach(([x, y]) => {
    circle(ctx, x, y, 13, '#e03a2e'); circle(ctx, x - 4, y - 5, 3.5, '#ff9a8a');
    star(ctx, x, y - 13, 6, '#2e7d4f');
  });
  // mushrooms
  [[306, 356, 24], [338, 364, 18], [356, 352, 14]].forEach(([x, y, r]) => {
    rect(ctx, x - 6, y, 12, 22, '#f6ead2');
    ctx.beginPath(); ctx.arc(x, y + 2, r, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#c94f30'; ctx.fill();
    const spots = alt ? 2 : 5;
    for (let i = 0; i < spots; i++) circle(ctx, x - r * 0.5 + i * r * 0.28, y - r * 0.42 + (i % 2) * 5, 3.4, '#fff6e0');
  });
  // sprout
  ellipse(ctx, 140, 374, 34, 10, '#6e4525');
  line(ctx, 140, 374, 140, 344, '#2e7d4f', 5);
  leaf(ctx, 126, 340, 15, '#4ade80', -0.8);
  leaf(ctx, 154, 340, 15, '#4ade80', 0.8);
  if (alt) leaf(ctx, 140, 328, 14, '#4ade80', 0);
  // watering can
  const canCol = alt ? '#c94f30' : '#2e7d9e';
  roundRect(ctx, 446, 318, 58, 40, 9, canCol);
  poly(ctx, [[446, 330], [414, 306], [422, 298], [450, 318]], canCol);
  circle(ctx, 418, 300, 9, canCol);
  ctx.beginPath(); ctx.arc(478, 316, 20, Math.PI, 0); ctx.strokeStyle = canCol; ctx.lineWidth = 7; ctx.stroke();
  flower(ctx, 475, 338, 8, '#ffffff', '#ffd23a');
  // stepping stones + flowers row
  [60, 240, 400].forEach((x) => ellipse(ctx, x, 388, 34, 9, '#c9ccd4'));
  for (let i = 0; i < 8; i++) flower(ctx, 36 + i * 68, 356 + (i % 2) * 16, 7, ['#e86a8a', '#c95fd0', '#ffb03a'][i % 3], '#fff3a0');
}

export function paintVolcano(ctx, alt) {
  gradientSky(ctx, 560, 400, '#f7d9a8', '#f0a868');
  circle(ctx, 64, 52, 26, '#fff3a0'); ring(ctx, 64, 52, 34, 'rgba(255,220,120,0.6)', 5);
  // sea strip left
  rect(ctx, 0, 220, 150, 180, '#2e8aa8');
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.arc(24 + i * 28, 252 + (i % 2) * 26, 13, Math.PI * 0.1, Math.PI * 0.9);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3; ctx.stroke();
  }
  // boat
  poly(ctx, [[38, 232], [118, 232], [102, 254], [54, 254]], '#7a4a21');
  line(ctx, 78, 232, 78, 156, '#5d3a1e', 5);
  poly(ctx, [[82, 160], [82, 226], [124, 226]], '#f6ead2');
  const stripes = alt ? 1 : 3;
  for (let i = 0; i < stripes; i++) line(ctx, 84, 182 + i * 16, 112 - i * 6, 182 + i * 16, '#c94f30', 6);
  poly(ctx, [[74, 168], [74, 222], [44, 222]], '#e8d5ae');
  // volcano
  poly(ctx, [[150, 400], [252, 108], [338, 108], [452, 400]], '#6e4a3f');
  poly(ctx, [[252, 108], [338, 108], [322, 150], [268, 150]], '#4a322a');
  ellipse(ctx, 295, 110, 44, 12, '#ff6a2e');
  ellipse(ctx, 295, 108, 30, 8, '#ffb03a');
  // ash cap on the shoulder peak
  poly(ctx, [[150, 400], [206, 196], [262, 400]], '#7d5a4a');
  poly(ctx, [[186, 238], [206, 196], [228, 240], [214, 252], [200, 240]], alt ? '#e8e2d8' : '#9a8a7d');
  if (alt) poly(ctx, [[178, 262], [206, 196], [236, 264], [220, 278], [204, 262], [190, 276]], '#e8e2d8');
  // lava flow
  ctx.beginPath();
  if (alt) { ctx.moveTo(295, 118); ctx.bezierCurveTo(340, 160, 306, 196, 356, 248); ctx.bezierCurveTo(386, 282, 366, 330, 392, 400); }
  else { ctx.moveTo(295, 118); ctx.bezierCurveTo(262, 162, 306, 198, 272, 252); ctx.bezierCurveTo(248, 292, 282, 340, 262, 400); }
  ctx.strokeStyle = '#ff6a2e'; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.stroke();
  ctx.strokeStyle = '#ffb03a'; ctx.lineWidth = 7; ctx.stroke();
  // smoke rings
  const rings = alt ? 2 : 4;
  for (let i = 0; i < rings; i++) {
    ring(ctx, 292 + (i % 2) * 14 - 7, 76 - i * 20, 15 + i * 5, 'rgba(110,100,95,0.75)', 7);
  }
  rect(ctx, 0, 352, 560, 48, '#c9a86a');
  // post office hut
  roundRect(ctx, 196, 252, 150, 100, 8, '#f2e2c4');
  poly(ctx, [[186, 256], [356, 256], [322, 216], [220, 216]], '#a03a2e');
  roundRect(ctx, 252, 292, 40, 60, 6, '#6e4525');
  circle(ctx, 284, 324, 4, '#e8b64c');
  roundRect(ctx, 210, 274, 32, 32, 5, '#ffe9a8');
  roundRect(ctx, 304, 274, 32, 32, 5, '#ffe9a8');
  // sign with arrow
  rect(ctx, 298, 196, 10, 34, '#6e4525');
  roundRect(ctx, 238, 206, 136, 40, 9, '#33415e');
  text(ctx, 'POST', 292, 227, 26, '#f6ead2');
  if (alt) poly(ctx, [[330, 218], [352, 227], [330, 236]], '#ffd23a');
  else poly(ctx, [[254, 218], [232, 227], [254, 236]], '#ffd23a');
  // lantern on a pole
  line(ctx, 176, 262, 176, 168, '#5d3a1e', 6);
  roundRect(ctx, 162, 146, 28, 36, 7, '#33415e');
  circle(ctx, 176, 164, 10, alt ? '#6a6a5a' : '#ffe28a');
  if (!alt) { ctx.globalAlpha = 0.25; circle(ctx, 176, 164, 26, '#ffe28a'); ctx.globalAlpha = 1; }
  poly(ctx, [[158, 146], [194, 146], [184, 132], [168, 132]], '#a03a2e');
  // parrot on palm branch
  line(ctx, 440, 210, 528, 176, '#6e4525', 8);
  if (!alt) {
    bird(ctx, 478, 156, '#2ea86a', '#e03a2e', 1.15);
    poly(ctx, [[458, 168], [440, 214], [466, 176]], '#2e7fd0');
  }
  // palm tree
  ctx.beginPath(); ctx.moveTo(516, 400); ctx.quadraticCurveTo(500, 320, 516, 252);
  ctx.strokeStyle = '#8a5a33'; ctx.lineWidth = 15; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.08 + i * 0.17);
    leaf(ctx, 516 + Math.cos(a) * 44, 244 - Math.sin(a) * 30, 34, '#2e9e5f', a + Math.PI / 2);
  }
  const coconuts = alt ? 2 : 4;
  [[500, 262], [522, 258], [512, 276], [532, 272]].slice(0, coconuts).forEach(([x, y]) =>
    circle(ctx, x, y, 10, '#6e4525'));
  // statue with lei
  roundRect(ctx, 404, 300, 48, 58, 8, '#8a8a92');
  circle(ctx, 428, 278, 22, '#9a9aa2');
  circle(ctx, 420, 274, 3, '#333'); circle(ctx, 436, 274, 3, '#333');
  ellipse(ctx, 428, 288, 8, 4, '#5a5a62');
  const leiCol = alt ? '#4a7fd0' : '#e86a8a';
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.15 + i * 0.12);
    flower(ctx, 428 + Math.cos(a) * 24, 296 + Math.sin(a) * 17, 6, leiCol, '#ffd23a');
  }
  // giant envelope with stamp
  ctx.save(); ctx.translate(142, 296); ctx.rotate(-0.06);
  roundRect(ctx, -52, -34, 104, 68, 6, '#fff6e0');
  poly(ctx, [[-52, -34], [52, -34], [0, 8]], '#e8d5ae');
  line(ctx, -52, 34, -8, 2, '#c9b48a', 3); line(ctx, 52, 34, 8, 2, '#c9b48a', 3);
  rect(ctx, 24, -28, 22, 26, alt ? '#2e7fd0' : '#e03a2e');
  star(ctx, 35, -15, 7, '#fff6e0');
  circle(ctx, -32, -14, 11, 'rgba(90,90,90,0.55)');
  text(ctx, 'AIR', -32, 18, 13, '#a03a2e');
  ctx.restore();
  // postbox with flag
  roundRect(ctx, 52, 300, 48, 58, 10, '#c22e3e');
  rect(ctx, 60, 314, 32, 7, '#5d1a22');
  text(ctx, 'POST', 76, 340, 13, '#f6ead2');
  if (alt) { rect(ctx, 100, 322, 6, 26, '#e8b64c'); }
  else { rect(ctx, 100, 292, 6, 26, '#e8b64c'); poly(ctx, [[106, 292], [124, 298], [106, 304]], '#e8b64c'); }
  // turtle carrying a parcel
  ellipse(ctx, 322, 362, 38, 19, '#4a8a5a');
  ellipse(ctx, 322, 356, 27, 14, '#6fae7a');
  circle(ctx, 364, 356, 11, '#6fae7a'); circle(ctx, 368, 352, 2.6, '#221');
  ellipse(ctx, 296, 378, 12, 6, '#4a8a5a'); ellipse(ctx, 348, 378, 12, 6, '#4a8a5a');
  if (!alt) {
    roundRect(ctx, 300, 316, 44, 32, 5, '#c9a86a');
    line(ctx, 322, 316, 322, 348, '#a03a2e', 4); line(ctx, 300, 332, 344, 332, '#a03a2e', 4);
  }
  for (let i = 0; i < 6; i++) flower(ctx, 170 + i * 62, 384, 7, ['#e86a8a', '#ffb03a', '#ffffff'][i % 3], '#ffd23a');
}
