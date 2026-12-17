// Screenshot staging behind ?shot=cover|harder|pressure|won.
// Each scene is reached by playing the real rules: differences are found
// through the same clickAt() a player's mouse uses, hints through
// useHint(), and time is advanced with tick(), so every screenshot is a
// frame the game itself can really produce. Ages are then settled so
// markers sit at full size instead of mid-pop.

import { clickAt, startLevel, tick, useHint } from './game-state.js';
import { LEVELS } from './levels.js';

function findByIds(game, ids) {
  const level = LEVELS[game.levelIndex];
  for (const id of ids) {
    const difference = level.differences.find((d) => d.id === id);
    clickAt(game, difference.x, difference.y);
  }
}

function settle(game, seconds) {
  // Advance animations without draining the clock the shot wants to show:
  // tick in small steps, then hand the seconds back unless time-up is the
  // point of the scene.
  const before = game.secondsLeft;
  for (let t = 0; t < seconds; t += 1 / 60) tick(game, 1 / 60);
  if (game.phase === 'playing') game.secondsLeft = before;
}

/**
 * Stage the named screenshot on `game`. Unknown names stage the cover.
 * cover:    Harbour Market, 3 found and ringed, 5 still hiding.
 * harder:   The Night Platform (11 differences), 4 found, 7 left.
 * pressure: Clockmaker's Bench, 5 found, hint ring burning, clock low.
 * won:      Bakery Window completed, every ring on, win card up.
 */
export function stageShot(name, game) {
  if (name === 'harder') {
    startLevel(game, 3);
    game.score = 1450;
    findByIds(game, ['t-sign', 't-signal', 't-passenger', 't-pigeon']);
    game.secondsLeft = 96;
    settle(game, 1.2);
    game.noteAge = 99; // keep the frame clean of the toast
    return;
  }
  if (name === 'pressure') {
    startLevel(game, 1);
    game.score = 2100;
    findByIds(game, ['c-shelf-clock', 'c-moon', 'c-big-clock', 'c-lamp', 'c-gear']);
    game.secondsLeft = 24; // red clock, thin pressure bar
    useHint(game); // amber ring on the next unfound difference
    settle(game, 0.9);
    game.hintAge = 0.55; // mid-pulse, clearly visible
    game.noteAge = 99;
    return;
  }
  if (name === 'won') {
    startLevel(game, 4);
    game.score = 900;
    game.secondsLeft = 63; // set before the last find so the time bonus is honest
    const level = LEVELS[game.levelIndex];
    findByIds(game, level.differences.map((d) => d.id));
    settle(game, 1.2);
    game.noteAge = 99;
    return;
  }
  if (name === 'garden' || name === 'bakery') {
    // Extra staging used to play-test scenes 3 and 5 headlessly; the
    // submitted screenshots are the four named in shots.json.
    startLevel(game, name === 'garden' ? 2 : 4);
    const level = LEVELS[game.levelIndex];
    findByIds(game, level.differences.slice(0, 3).map((d) => d.id));
    settle(game, 1.2);
    game.noteAge = 99;
    return;
  }
  // cover
  startLevel(game, 0);
  findByIds(game, ['h-gull', 'h-sail', 'h-cat']);
  game.secondsLeft = 142;
  settle(game, 1.2);
  game.noteAge = 99;
}
