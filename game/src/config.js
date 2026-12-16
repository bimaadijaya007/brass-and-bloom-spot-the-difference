// Brass & Bloom — shared layout constants for the difference hunt.
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_W = 560;
export const PANEL_H = 400;
export const PANEL_LEFT = { x: 36, y: 124 };
export const PANEL_RIGHT = { x: 684, y: 124 };
export const DIFFS_PER_SCENE = 12;
export const MODES = {
  campaign: { label: 'Campaign', seconds: 240, hints: 3, mistakePenalty: 8 },
  rush: { label: 'Rush', seconds: 90, hints: 1, mistakePenalty: 5 },
  zen: { label: 'Zen', seconds: 0, hints: 99, mistakePenalty: 0 },
};
export const GRADE_BANDS = [
  [92, 'S'], [80, 'A'], [66, 'B'], [50, 'C'], [0, 'D'],
];
export function gradeFor(percent) {
  for (const [floor, letter] of GRADE_BANDS) if (percent >= floor) return letter;
  return 'D';
}
