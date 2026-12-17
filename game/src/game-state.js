// Game state and rules for Second Look: which scene is showing, what has
// been found, the clock, hints, streaks and score. Rendering and input live
// elsewhere; this module only decides what a click or a second means.

import { RULES } from './config.js';
import { LEVELS } from './levels.js';

export const PHASE_PLAYING = 'playing';
export const PHASE_WON = 'won';
export const PHASE_TIME_UP = 'time-up';

export function createGame() {
  return {
    levelIndex: 0,
    phase: PHASE_PLAYING,
    found: new Map(), // difference id -> seconds since it was found (marker pop-in)
    secondsLeft: LEVELS[0].seconds,
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hintsLeft: LEVELS[0].hints,
    hintCooldown: 0, // seconds until another hint may be used
    hintTarget: null, // difference id the current hint ring points at
    hintAge: Infinity, // seconds since the hint was shown
    wrongMark: null, // {x, y, age} panel-local flash for a wrong click
    lastNote: '', // "a gull has flown off" — shown briefly after a find
    noteAge: Infinity,
    finishedLevels: new Set(),
  };
}

export function currentLevel(game) {
  return LEVELS[game.levelIndex];
}

export function remainingCount(game) {
  return currentLevel(game).differences.length - game.found.size;
}

export function startLevel(game, levelIndex) {
  game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, levelIndex));
  game.phase = PHASE_PLAYING;
  game.found = new Map();
  game.secondsLeft = currentLevel(game).seconds;
  game.streak = 0;
  game.mistakes = 0;
  game.hintsLeft = currentLevel(game).hints;
  game.hintCooldown = 0;
  game.hintTarget = null;
  game.hintAge = Infinity;
  game.wrongMark = null;
  game.lastNote = '';
  game.noteAge = Infinity;
}

/**
 * Register a click at panel-local (x, y) on either picture.
 * Returns 'found', 'wrong', 'already' or 'ignored' so the caller can
 * play the matching sound.
 */
export function clickAt(game, x, y) {
  if (game.phase !== PHASE_PLAYING) return 'ignored';
  const level = currentLevel(game);
  let nearest = null;
  let nearestDistance = Infinity;
  for (const difference of level.differences) {
    const distance = Math.hypot(x - difference.x, y - difference.y);
    if (distance < nearestDistance) {
      nearest = difference;
      nearestDistance = distance;
    }
  }
  if (nearest !== null && nearestDistance <= nearest.radius + 6) {
    if (game.found.has(nearest.id)) return 'already';
    game.found.set(nearest.id, 0);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.score += RULES.foundBasePoints + (game.streak - 1) * RULES.streakBonusPoints;
    game.lastNote = nearest.note;
    game.noteAge = 0;
    if (game.hintTarget === nearest.id) game.hintTarget = null;
    if (remainingCount(game) === 0) {
      game.phase = PHASE_WON;
      game.score += Math.ceil(game.secondsLeft) * RULES.timeBonusPerSecond;
      game.finishedLevels.add(game.levelIndex);
    }
    return 'found';
  }
  game.mistakes += 1;
  game.streak = 0;
  game.secondsLeft = Math.max(0, game.secondsLeft - RULES.wrongClickSeconds);
  game.wrongMark = { x, y, age: 0 };
  if (game.secondsLeft <= 0) game.phase = PHASE_TIME_UP;
  return 'wrong';
}

/**
 * Spend a hint: ring one unfound difference for a few seconds.
 * Returns true when a hint was actually shown.
 */
export function useHint(game) {
  if (game.phase !== PHASE_PLAYING) return false;
  if (game.hintsLeft <= 0 || game.hintCooldown > 0) return false;
  const unfound = currentLevel(game).differences.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return false;
  // Point at the unfound difference closest to the middle of the scene the
  // player has explored least: simply the first unfound in scene order,
  // which walks the picture top-to-bottom as hints are spent.
  game.hintTarget = unfound[0].id;
  game.hintAge = 0;
  game.hintsLeft -= 1;
  game.hintCooldown = RULES.hintCooldownSeconds;
  game.streak = 0;
  return true;
}

/** Advance timers and animations by dt seconds. */
export function tick(game, dt) {
  for (const [id, age] of game.found) game.found.set(id, age + dt);
  game.noteAge += dt;
  game.hintAge += dt;
  if (game.hintAge > RULES.hintPulseSeconds) game.hintTarget = null;
  if (game.wrongMark !== null) {
    game.wrongMark.age += dt;
    if (game.wrongMark.age > 0.7) game.wrongMark = null;
  }
  if (game.phase !== PHASE_PLAYING) return;
  game.secondsLeft = Math.max(0, game.secondsLeft - dt);
  game.hintCooldown = Math.max(0, game.hintCooldown - dt);
  if (game.secondsLeft <= 0) game.phase = PHASE_TIME_UP;
}

/** Stars for the win screen: speed, accuracy and hints all count. */
export function starRating(game) {
  const level = currentLevel(game);
  let stars = 1;
  if (game.mistakes <= 3 && game.secondsLeft > level.seconds * 0.18) stars = 2;
  if (game.mistakes <= 1 && game.hintsLeft === level.hints
    && game.secondsLeft > level.seconds * 0.35) stars = 3;
  return stars;
}
