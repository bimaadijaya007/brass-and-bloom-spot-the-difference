// Screenshot presets (?shot=cover|coral|train|greenhouse): real hunt states
// mid-game, markers on the finds, several differences still hiding, and the
// LEFT counter doing its job. The maker renders these in Chrome.
import { createHunt, clickPanel } from './state.js';
import { SCENES } from './scenes.js';

const PRESETS = {
  cover: { scene: 0, finds: 5, score: 640, streak: 3, secondsLeft: 187 },
  coral: { scene: 1, finds: 6, score: 1490, streak: 4, secondsLeft: 164 },
  train: { scene: 2, finds: 4, score: 2310, streak: 2, secondsLeft: 141 },
  greenhouse: { scene: 4, finds: 7, score: 3980, streak: 5, secondsLeft: 118 },
};

export function shotHunt(name) {
  const preset = PRESETS[name];
  if (!preset) return null;
  const hunt = createHunt('campaign', 16);
  hunt.sceneIndex = preset.scene;
  hunt.scenesCleared = preset.scene;
  // earlier scenes count as fully found for the HUD totals
  for (let s = 0; s < preset.scene; s++) {
    for (const diff of SCENES[s].diffs) hunt.foundLog.push(`${SCENES[s].key}:${diff.id}`);
  }
  const order = [0, 4, 8, 2, 10, 6, 1, 5, 9, 3, 11, 7];
  for (let i = 0; i < preset.finds; i++) {
    const diff = SCENES[preset.scene].diffs[order[i]];
    clickPanel(hunt, diff.x, diff.y, 1000 + i);
  }
  hunt.score = preset.score;
  hunt.streak = preset.streak;
  hunt.bestStreak = Math.max(hunt.bestStreak, preset.streak);
  hunt.secondsLeft = preset.secondsLeft;
  hunt.hintsLeft = 2;
  hunt.message = `${SCENES[preset.scene].diffs[order[preset.finds - 1]].label}. Keep hunting.`;
  return hunt;
}
export const SHOT_NAMES = Object.keys(PRESETS);
