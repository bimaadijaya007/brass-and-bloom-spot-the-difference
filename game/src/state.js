// Pure hunt logic: no canvas, no DOM, so a headless playthrough can
// drive a full campaign and prove it deterministic.
import { MODES, gradeFor } from './config.js';
import { SCENES, TOTAL_DIFFS } from './scenes.js';

export function createHunt(modeKey = 'campaign', seed = 1) {
  const mode = MODES[modeKey] || MODES.campaign;
  return {
    modeKey, seed, sceneIndex: 0, phase: 'playing',
    found: new Set(), foundLog: [], mistakes: 0, streak: 0, bestStreak: 0,
    score: 0, hintsLeft: mode.hints, hintId: null, hintUntil: 0,
    secondsLeft: mode.seconds, elapsed: 0, message: 'Find 12 differences.',
    lastClick: null, scenesCleared: 0,
  };
}
export function currentScene(hunt) { return SCENES[hunt.sceneIndex]; }
export function remainingInScene(hunt) {
  return currentScene(hunt).diffs.filter((diff) => !hunt.found.has(diff.id)).length;
}
export function totalFound(hunt) { return hunt.foundLog.length; }
export function totalRemaining(hunt) { return TOTAL_DIFFS - totalFound(hunt); }

export function clickPanel(hunt, x, y, nowMs = 0) {
  if (hunt.phase !== 'playing') return { result: 'ignored' };
  const scene = currentScene(hunt);
  const hit = scene.diffs.find((diff) => !hunt.found.has(diff.id)
    && Math.hypot(diff.x - x, diff.y - y) <= diff.r);
  hunt.lastClick = { x, y, at: nowMs, ok: Boolean(hit) };
  if (!hit) {
    hunt.mistakes += 1; hunt.streak = 0;
    const penalty = MODES[hunt.modeKey].mistakePenalty;
    if (hunt.secondsLeft > 0) hunt.secondsLeft = Math.max(0, hunt.secondsLeft - penalty);
    hunt.score = Math.max(0, hunt.score - 25);
    hunt.message = penalty ? `Not there. −${penalty}s.` : 'Not there. Keep looking.';
    return { result: 'miss', mistakes: hunt.mistakes };
  }
  hunt.found.add(hit.id);
  hunt.foundLog.push(`${scene.key}:${hit.id}`);
  hunt.streak += 1;
  hunt.bestStreak = Math.max(hunt.bestStreak, hunt.streak);
  const gained = 100 + (hunt.streak - 1) * 15;
  hunt.score += gained;
  if (hunt.hintId === hit.id) hunt.hintId = null;
  hunt.message = `${hit.label}. +${gained}`;
  if (remainingInScene(hunt) === 0) {
    hunt.scenesCleared += 1;
    hunt.score += 250;
    if (hunt.sceneIndex >= SCENES.length - 1) {
      hunt.phase = 'won';
      hunt.message = 'Every difference found. The conservatory is yours.';
    } else {
      hunt.phase = 'scene-clear';
      hunt.message = `${scene.title} cleared. +250 bonus.`;
    }
  }
  return { result: 'found', diff: hit, gained, remaining: remainingInScene(hunt) };
}

export function nextScene(hunt) {
  if (hunt.phase !== 'scene-clear') return false;
  hunt.sceneIndex += 1;
  hunt.found = new Set();
  hunt.hintId = null;
  hunt.phase = 'playing';
  hunt.message = `Find 12 differences in ${currentScene(hunt).title}.`;
  return true;
}

export function useHint(hunt, nowMs = 0) {
  if (hunt.phase !== 'playing' || hunt.hintsLeft <= 0) return null;
  const left = currentScene(hunt).diffs.filter((diff) => !hunt.found.has(diff.id));
  if (!left.length) return null;
  hunt.hintsLeft -= 1;
  hunt.hintId = left[0].id;
  hunt.hintUntil = nowMs + 2600;
  hunt.score = Math.max(0, hunt.score - 40);
  hunt.message = 'A brass ring pulses where a difference hides.';
  return left[0];
}

export function tickHunt(hunt, dtSeconds) {
  if (hunt.phase !== 'playing') return hunt.phase;
  hunt.elapsed += dtSeconds;
  if (MODES[hunt.modeKey].seconds > 0) {
    hunt.secondsLeft = Math.max(0, hunt.secondsLeft - dtSeconds);
    if (hunt.secondsLeft <= 0) {
      hunt.phase = 'time-up';
      hunt.message = 'Time. The twins keep their remaining secrets.';
    }
  }
  return hunt.phase;
}

export function huntSummary(hunt) {
  const percent = Math.round((totalFound(hunt) / TOTAL_DIFFS) * 100);
  return {
    found: totalFound(hunt), total: TOTAL_DIFFS, percent,
    grade: gradeFor(percent), score: hunt.score, mistakes: hunt.mistakes,
    bestStreak: hunt.bestStreak, scenesCleared: hunt.scenesCleared,
    phase: hunt.phase,
  };
}

// Scripted full playthrough used by the maker's verification: clicks every
// difference in order, with one deliberate miss and one hint per scene.
export function simulateCampaign(seed = 1) {
  const hunt = createHunt('campaign', seed);
  for (let s = 0; s < SCENES.length; s++) {
    clickPanel(hunt, 8, 392, s * 1000);
    useHint(hunt, s * 1000);
    for (const diff of SCENES[s].diffs) clickPanel(hunt, diff.x, diff.y, s * 1000 + 1);
    if (s < SCENES.length - 1) nextScene(hunt);
  }
  return huntSummary(hunt);
}
