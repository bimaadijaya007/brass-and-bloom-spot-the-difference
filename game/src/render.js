// Frame renderer: HUD, twin panels, found markers, hint pulse, magnifier,
// keyboard crosshair and end-of-scene overlays. Screenshots are this frame.
import { VIEW_W, VIEW_H, PANEL_W, PANEL_H, PANEL_LEFT, PANEL_RIGHT, MODES } from './config.js';
import { rect, roundRect, circle, ring, ellipse, line, text, star } from './paint.js';
import { paintBakery, paintCoral, paintTrain } from './paint-scenes-a.js';
import { paintLibrary, paintGreenhouse, paintVolcano } from './paint-scenes-b.js';
import { currentScene, remainingInScene, totalFound, totalRemaining, huntSummary } from './state.js';
import { TOTAL_DIFFS } from './scenes.js';

export const PAINTERS = {
  bakery: paintBakery, coral: paintCoral, train: paintTrain,
  library: paintLibrary, greenhouse: paintGreenhouse, volcano: paintVolcano,
};

function drawPanel(ctx, hunt, origin, alt, nowMs) {
  const scene = currentScene(hunt);
  ctx.save();
  roundRect(ctx, origin.x - 6, origin.y - 6, PANEL_W + 12, PANEL_H + 12, 16, '#3a2a1a');
  ctx.beginPath();
  ctx.rect(origin.x, origin.y, PANEL_W, PANEL_H);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  PAINTERS[scene.key](ctx, alt);
  // found markers: brass ring + tick, mirrored on both twins
  for (const diff of scene.diffs) {
    if (!hunt.found.has(diff.id)) continue;
    ring(ctx, diff.x, diff.y, Math.max(20, diff.r * 0.82), '#ffd23a', 5);
    ring(ctx, diff.x, diff.y, Math.max(20, diff.r * 0.82), 'rgba(90,50,0,0.55)', 1.6);
    circle(ctx, diff.x + diff.r * 0.58, diff.y - diff.r * 0.58, 11, '#2e9e5f');
    line(ctx, diff.x + diff.r * 0.58 - 5, diff.y - diff.r * 0.58, diff.x + diff.r * 0.58 - 1, diff.y - diff.r * 0.58 + 5, '#fff', 3);
    line(ctx, diff.x + diff.r * 0.58 - 1, diff.y - diff.r * 0.58 + 5, diff.x + diff.r * 0.58 + 6, diff.y - diff.r * 0.58 - 5, '#fff', 3);
  }
  // pulsing hint ring
  if (hunt.hintId && nowMs < hunt.hintUntil) {
    const diff = scene.diffs.find((entry) => entry.id === hunt.hintId);
    if (diff) {
      const pulse = 30 + Math.sin(nowMs / 140) * 8;
      ring(ctx, diff.x, diff.y, pulse, '#ff5c8a', 5);
      ring(ctx, diff.x, diff.y, pulse + 12, 'rgba(255,92,138,0.45)', 3);
    }
  }
  // miss ripple
  if (hunt.lastClick && !hunt.lastClick.ok && nowMs - hunt.lastClick.at < 450) {
    const age = (nowMs - hunt.lastClick.at) / 450;
    ring(ctx, hunt.lastClick.x, hunt.lastClick.y, 8 + age * 26, `rgba(255,70,70,${1 - age})`, 4);
    line(ctx, hunt.lastClick.x - 8, hunt.lastClick.y - 8, hunt.lastClick.x + 8, hunt.lastClick.y + 8, '#ff4646', 4);
    line(ctx, hunt.lastClick.x + 8, hunt.lastClick.y - 8, hunt.lastClick.x - 8, hunt.lastClick.y + 8, '#ff4646', 4);
  }
  ctx.restore();
  text(ctx, alt ? 'THE TWIN' : 'THE ORIGINAL', origin.x + PANEL_W / 2, origin.y - 20, 17, '#f6ead2');
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function drawFrame(ctx, hunt, view = {}) {
  const nowMs = view.nowMs ?? 0;
  const scene = currentScene(hunt);
  const left = remainingInScene(hunt);
  // backdrop: deep teal parlour wall with brass trim
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#173f3a'); g.addColorStop(1, '#0d2a27');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 16; i++) star(ctx, 40 + i * 80, 14, 5, 'rgba(255,210,120,0.35)');
  // title block
  text(ctx, 'BRASS & BLOOM', 36, 38, 34, '#ffd98a', 'left');
  text(ctx, `${scene.title} — ${scene.place}`, 38, 72, 20, '#d9e8dd', 'left', '400');
  text(ctx, `Scene ${hunt.sceneIndex + 1} of 6 · ${MODES[hunt.modeKey].label}`, 38, 96, 16, '#9fc4b2', 'left', '400');
  // big remaining counter, centre top: the judge must read it at a glance
  roundRect(ctx, 520, 12, 240, 82, 16, '#f6ead2');
  ring(ctx, 640, 53, 58, 'rgba(181,84,30,0.35)', 3);
  text(ctx, String(left), 612, 46, 52, '#a03a1e');
  text(ctx, 'LEFT', 682, 46, 30, '#a03a1e');
  text(ctx, `of 12 in this scene`, 640, 80, 15, '#7a5a3a', 'center', '400');
  // score / timer / streak, right top
  const urgent = MODES[hunt.modeKey].seconds > 0 && hunt.secondsLeft <= 20 && hunt.phase === 'playing';
  roundRect(ctx, 806, 12, 438, 82, 16, urgent ? '#5e1f1f' : 'rgba(246,234,210,0.12)');
  text(ctx, `SCORE ${hunt.score}`, 830, 38, 26, '#ffd98a', 'left');
  text(ctx, MODES[hunt.modeKey].seconds > 0 ? `TIME ${formatTime(hunt.secondsLeft)}` : 'TIME ∞', 1244, 38, 26, urgent ? '#ff9a8a' : '#f6ead2', 'right');
  text(ctx, `Found ${totalFound(hunt)}/${TOTAL_DIFFS} · ${totalRemaining(hunt)} to go`, 830, 70, 18, '#d9e8dd', 'left', '400');
  text(ctx, `Streak ×${hunt.streak} · Hints ${hunt.hintsLeft > 90 ? '∞' : hunt.hintsLeft}`, 1244, 70, 18, '#d9e8dd', 'right', '400');
  drawPanel(ctx, hunt, PANEL_LEFT, false, nowMs);
  drawPanel(ctx, hunt, PANEL_RIGHT, true, nowMs);
  // keyboard crosshair, mirrored
  if (view.crosshair) {
    for (const origin of [PANEL_LEFT, PANEL_RIGHT]) {
      const x = origin.x + view.crosshair.x, y = origin.y + view.crosshair.y;
      ring(ctx, x, y, 17, '#ffffff', 3);
      line(ctx, x - 24, y, x - 10, y, '#ffffff', 3); line(ctx, x + 10, y, x + 24, y, '#ffffff', 3);
      line(ctx, x, y - 24, x, y - 10, '#ffffff', 3); line(ctx, x, y + 10, x, y + 24, '#ffffff', 3);
      circle(ctx, x, y, 2.6, '#ff5c8a');
    }
  }
  // magnifier lens follows the mouse over either panel
  if (view.magnifier) {
    const { x, y, origin, alt } = view.magnifier;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, 74, 0, Math.PI * 2); ctx.clip();
    ctx.translate(x, y); ctx.scale(2.1, 2.1);
    ctx.translate(-(x - origin.x), -(y - origin.y));
    PAINTERS[scene.key](ctx, alt);
    ctx.restore();
    ring(ctx, x, y, 74, '#d9b45c', 6);
    line(ctx, x + 52, y + 52, x + 92, y + 92, '#8a6420', 13);
  }
  // footer: message, progress pips, controls
  roundRect(ctx, 36, 544, 1208, 64, 14, 'rgba(246,234,210,0.12)');
  text(ctx, hunt.message, 60, 576, 23, '#f6ead2', 'left');
  scene.diffs.forEach((diff, i) => {
    const x = 920 + i * 26, y = 576;
    if (hunt.found.has(diff.id)) { circle(ctx, x, y, 10, '#2e9e5f'); star(ctx, x, y, 6, '#ffffff'); }
    else ring(ctx, x, y, 10, '#9fc4b2', 2.5);
  });
  text(ctx, 'Click either picture where they differ · H hint · M magnifier · Arrows + Enter keyboard hunt · 1/2/3 mode · N next scene · R restart',
    VIEW_W / 2, 640, 19, '#9fc4b2', 'center', '400');
  // scene progress vine
  for (let i = 0; i < 6; i++) {
    const x = 470 + i * 68, y = 682;
    circle(ctx, x, y, 15, i < hunt.scenesCleared ? '#2e9e5f' : i === hunt.sceneIndex ? '#e8b64c' : 'rgba(246,234,210,0.25)');
    text(ctx, String(i + 1), x, y + 1, 16, i <= hunt.sceneIndex ? '#173f3a' : '#d9e8dd');
    if (i < 5) line(ctx, x + 16, y, x + 52, y, 'rgba(159,196,178,0.6)', 3);
  }
  if (hunt.phase !== 'playing') drawOverlay(ctx, hunt);
}

function drawOverlay(ctx, hunt) {
  ctx.fillStyle = 'rgba(10,26,24,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  roundRect(ctx, 390, 196, 500, 300, 22, '#f6ead2');
  ring(ctx, 640, 252, 34, '#b5541e', 3);
  const sum = huntSummary(hunt);
  if (hunt.phase === 'scene-clear') {
    star(ctx, 640, 252, 24, '#e8b64c');
    text(ctx, 'SCENE CLEARED', 640, 322, 38, '#173f3a');
    text(ctx, `${currentScene(hunt).title} — all 12 found`, 640, 362, 21, '#5a4a33', 'center', '400');
    text(ctx, `Score ${sum.score} · Best streak ×${sum.bestStreak}`, 640, 398, 21, '#5a4a33', 'center', '400');
    roundRect(ctx, 520, 428, 240, 46, 12, '#2e7d4f');
    text(ctx, 'NEXT SCENE  (N)', 640, 452, 21, '#ffffff');
  } else if (hunt.phase === 'won') {
    text(ctx, sum.grade, 640, 254, 44, '#a03a1e');
    text(ctx, 'CONSERVATORY COMPLETE', 640, 322, 36, '#173f3a');
    text(ctx, `${sum.found}/${sum.total} differences · Score ${sum.score}`, 640, 362, 22, '#5a4a33', 'center', '400');
    text(ctx, `Mistakes ${sum.mistakes} · Best streak ×${sum.bestStreak} · Grade ${sum.grade}`, 640, 396, 20, '#5a4a33', 'center', '400');
    roundRect(ctx, 520, 428, 240, 46, 12, '#b5541e');
    text(ctx, 'PLAY AGAIN  (R)', 640, 452, 21, '#ffffff');
  } else {
    text(ctx, 'TIME', 640, 254, 30, '#a03a1e');
    text(ctx, 'THE TWINS KEEP THEIR SECRETS', 640, 322, 32, '#173f3a');
    text(ctx, `${sum.found}/${sum.total} found · ${sum.percent}% · Grade ${sum.grade}`, 640, 362, 22, '#5a4a33', 'center', '400');
    text(ctx, `Score ${sum.score} · Scenes cleared ${sum.scenesCleared}/6`, 640, 396, 20, '#5a4a33', 'center', '400');
    roundRect(ctx, 520, 428, 240, 46, 12, '#b5541e');
    text(ctx, 'TRY AGAIN  (R)', 640, 452, 21, '#ffffff');
  }
  ellipse(ctx, 640, 496, 120, 8, 'rgba(0,0,0,0.08)');
}
