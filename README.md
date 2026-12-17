# Second Look — a spot-the-difference game

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/xnightgarap-95jp/best-spot-the-difference-game-20261216-0400-v2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/xnightgarap-95jp/best-spot-the-difference-game-20261216-0400-v2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two near-identical pictures fill the frame. Somewhere in each pair, a handful
of small betrayals are hiding: a lantern burning the wrong colour, a gull
that has flown off, a platform sign quietly renumbered. Click a difference
on either picture to ring it in green on both, and clear the scene before
the clock runs out.

![Second Look — Harbour Market at Dusk, 5 differences left](screenshots/1-cover.png)

## The five scenes

Difficulty climbs scene by scene — more differences, busier pictures, less
time:

1. **Harbour Market at Dusk** — 8 differences, 3:00. Lanterns, sails, a
   lighthouse, market stalls and a cat that changes coat.
2. **The Clockmaker's Bench** — 9 differences, 2:50. Shelf clocks, a
   pendulum, a pinned blueprint and a bench of gears.
3. **Rooftop Garden** — 10 differences, 2:45. String lights, laundry,
   tomatoes, sunflowers and a beehive.
4. **The Night Platform** — 11 differences, 2:40. A waiting train, luggage,
   pigeons and one bench cat.
5. **The Bakery Window** — 12 differences, 2:30. Loaves, jars, croissants,
   a layer cake and the cat asleep in the window.

Every scene is painted procedurally on canvas from the same drawing code;
the right-hand picture switches on that scene's deliberate differences
(colour swaps, missing or extra objects, changed counts, moved clock
hands). Nothing is copied from a commercial game, and there are no image or
audio files — sounds are synthesised with WebAudio.

## How it plays

- **Click either picture** to ring a difference; markers mirror on both.
- The **remaining counter** sits huge in the middle of the HUD; the clock
  and its pressure bar turn red under 30 seconds.
- A wrong click costs **5 seconds** and breaks your streak. Finds score
  100 plus a growing streak bonus, and leftover time pays out on a win.
- **Hints** are limited per scene and recharge on an 18-second cooldown;
  a hint rings one remaining difference in amber for a few seconds.
- Finish a scene for a **star rating** based on speed, misses and hints.
- Keyboard: `H` hint, `R` restart, `1`–`5` or `←`/`→` change scene,
  `Enter` advances after a win. Level dots are clickable too.

## Run it

The game is static files with no build step and no network requests:

```sh
node serve.ts          # then open http://localhost:8080
```

or serve `game/` with any static HTTP server and open `game/index.html`.

`main.ts` (Node 22, standard library only) is the hand-in program: it copies
`game/` and `screenshots/` to the output directory and writes `dossier.json`
with the vendored make.fun library in `vendor/makefun-game.ts`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real frames of the game, staged through its own rules via
`?shot=cover|harder|pressure|won` (see `shots.json` and `game/src/shots.js`).

## Source layout

One job per file under `game/src/`:

- `levels.js` — the five scenes and every difference's position and note
- `scene-harbour.js`, `scene-clockmaker.js`, `scene-garden.js`,
  `scene-platform.js`, `scene-bakery.js` — the procedural painters
- `painting-helpers.js` — shared canvas shapes, gradients and glows
- `game-state.js` — rules: finds, clock, hints, streaks, score, stars
- `markers.js` — found rings, the hint ring, the wrong-click cross
- `hud.js` — counter, clock bar, score, hint button, end cards
- `input.js` — mouse and keyboard
- `audio.js` — synthesised WebAudio sounds
- `shots.js` — screenshot staging through the real rules
- `main.js` — boot, frame loop, twin-picture rendering
- `config.js` — layout and rule constants

## License

MIT — see [LICENSE](LICENSE).
