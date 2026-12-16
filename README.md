# Brass & Bloom — a spot-the-difference hunt

![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bimaadijaya007/brass-and-bloom-spot-the-difference/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bimaadijaya007/brass-and-bloom-spot-the-difference/reward.svg)

Entered in the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Six hand-painted twin scenes — a clockwork bakery, a coral observatory, the
night mail train, an icebound library, a sky greenhouse and a volcano post
office — each hiding 12 differences between the original and its twin.
72 differences in all.

## Play

Serve the game folder with any static server, or:

```sh
node serve.ts        # then open http://localhost:8080
```

- Click either picture where the twins differ; a brass ring and tick mark
  every find on both panels, and the big counter shows how many are LEFT.
- Modes: **Campaign** (4:00, 3 hints), **Rush** (1:30, 1 hint), **Zen**
  (no clock). Keys `1`/`2`/`3` switch, `R` restarts.
- `H` pulses a hint ring, `M` toggles a 2.1× magnifier lens, arrow keys move
  a mirrored crosshair and `Enter` marks the spot, `N` advances a cleared
  scene.
- Streaks multiply the score; mistakes cost time; a full clear grades S–D.
- Every scene is painted procedurally on canvas — no image, font or sound
  files, no network requests. Sound is synthesised with WebAudio.

## Layout

- `game/` — the playable static game (`index.html` + ES modules in `src/`)
  - `src/scenes.js` scene catalogue and the 72 placed differences
  - `src/paint-scenes-a.js` / `src/paint-scenes-b.js` the six scene painters
  - `src/state.js` pure hunt logic (headless-verifiable), `src/render.js`
    the frame, `src/shots.js` screenshot presets, `src/audio.js` synth sounds
- `main.ts` — hands the game in and writes the dossier (make.fun kit)
- `screenshots/` — real renders of the game mid-hunt

MIT licensed.
