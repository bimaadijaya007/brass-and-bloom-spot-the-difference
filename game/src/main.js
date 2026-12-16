// Brass & Bloom — entry point: input, game loop, mode switching.
import { PANEL_W, PANEL_H, PANEL_LEFT, PANEL_RIGHT } from './config.js';
import { createHunt, clickPanel, nextScene, useHint, tickHunt } from './state.js';
import { drawFrame } from './render.js';
import { shotHunt } from './shots.js';
import { sounds } from './audio.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let hunt = (shot && shotHunt(shot)) || createHunt(params.get('mode') || 'campaign', 16);
let magnifierOn = false;
let mouse = null;
let crosshair = null;
let lastTickSecond = -1;

function panelAt(px, py) {
  for (const [origin, alt] of [[PANEL_LEFT, false], [PANEL_RIGHT, true]]) {
    if (px >= origin.x && px < origin.x + PANEL_W && py >= origin.y && py < origin.y + PANEL_H) {
      return { origin, alt, x: px - origin.x, y: py - origin.y };
    }
  }
  return null;
}
function canvasPoint(event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * (canvas.width / box.width),
    y: (event.clientY - box.top) * (canvas.height / box.height),
  };
}
function act(result) {
  if (result.result === 'found') {
    if (hunt.phase === 'won') sounds.win();
    else if (hunt.phase === 'scene-clear') sounds.clear();
    else sounds.found(hunt.streak);
  } else if (result.result === 'miss') sounds.miss();
}
canvas.addEventListener('pointermove', (event) => { mouse = canvasPoint(event); });
canvas.addEventListener('pointerleave', () => { mouse = null; });
canvas.addEventListener('pointerdown', (event) => {
  const point = canvasPoint(event);
  if (hunt.phase === 'scene-clear') { nextScene(hunt); return; }
  if (hunt.phase !== 'playing') { hunt = createHunt(hunt.modeKey, 16); return; }
  const hit = panelAt(point.x, point.y);
  if (hit) act(clickPanel(hunt, hit.x, hit.y, performance.now()));
});
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { if (useHint(hunt, performance.now())) sounds.hint(); }
  else if (key === 'm') magnifierOn = !magnifierOn;
  else if (key === 'n') nextScene(hunt);
  else if (key === 'r') hunt = createHunt(hunt.modeKey, 16);
  else if (key === '1') hunt = createHunt('campaign', 16);
  else if (key === '2') hunt = createHunt('rush', 16);
  else if (key === '3') hunt = createHunt('zen', 16);
  else if (key.startsWith('arrow')) {
    event.preventDefault();
    crosshair = crosshair || { x: PANEL_W / 2, y: PANEL_H / 2 };
    const step = event.shiftKey ? 6 : 18;
    if (key === 'arrowleft') crosshair.x = Math.max(8, crosshair.x - step);
    if (key === 'arrowright') crosshair.x = Math.min(PANEL_W - 8, crosshair.x + step);
    if (key === 'arrowup') crosshair.y = Math.max(8, crosshair.y - step);
    if (key === 'arrowdown') crosshair.y = Math.min(PANEL_H - 8, crosshair.y + step);
  } else if ((key === 'enter' || key === ' ') && crosshair) {
    event.preventDefault();
    act(clickPanel(hunt, crosshair.x, crosshair.y, performance.now()));
  }
});

let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - previous) / 1000);
  previous = now;
  if (!shot) {
    const before = hunt.phase;
    tickHunt(hunt, dt);
    if (before === 'playing' && hunt.phase === 'time-up') sounds.miss();
    const whole = Math.ceil(hunt.secondsLeft);
    if (hunt.phase === 'playing' && hunt.secondsLeft <= 10 && whole !== lastTickSecond) {
      lastTickSecond = whole; sounds.tick();
    }
  }
  const view = { nowMs: shot ? 1200 : now, crosshair };
  if (magnifierOn && mouse) {
    const hit = panelAt(mouse.x, mouse.y);
    if (hit) view.magnifier = { x: mouse.x, y: mouse.y, origin: hit.origin, alt: hit.alt };
  }
  drawFrame(ctx, hunt, view);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
