// Everything around the twin pictures: the title and scene name, the huge
// remaining counter in the middle, the clock and its pressure bar, score,
// streak, hint pips, level dots, the find-note toast and the end cards.

import { PANEL, PANEL_LEFT_X, PANEL_RIGHT_X, VIEW } from './config.js';
import {
  PHASE_TIME_UP, PHASE_WON, currentLevel, remainingCount, starRating,
} from './game-state.js';
import { LEVELS } from './levels.js';
import { circle, label, polygon, roundedRect, strokeLine } from './painting-helpers.js';

export const HINT_BUTTON = { x: 1052, y: 764, w: 208, h: 30 };
export const LEVEL_DOT_Y = 779;
export const LEVEL_DOT_X0 = 252;
export const LEVEL_DOT_GAP = 34;

function formatClock(seconds) {
  const whole = Math.ceil(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function drawTopBar(ctx, game, now) {
  const level = currentLevel(game);
  // Title block, left.
  label(ctx, 'SECOND LOOK', 24, 32, 31, '#ffffff', 'left');
  label(ctx, `${game.levelIndex + 1} · ${level.name}`, 24, 64, 20, '#aebadd', 'left', 600);
  label(ctx, level.tagline, 24, 88, 15, '#71809f', 'left', 600);

  // The remaining counter: the biggest thing on the frame after the pictures.
  const left = remainingCount(game);
  const urgent = game.phase === 'playing' && game.secondsLeft <= 20;
  const pillColour = left === 0 ? '#18c964' : urgent && Math.floor(now * 2) % 2 === 0 ? '#e23b3b' : '#ffd166';
  roundedRect(ctx, 492, 12, 296, 80, 20, pillColour);
  label(ctx, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 640, 44, left === 0 ? 40 : 47, '#16203a');
  label(ctx, `${game.found.size} of ${level.differences.length} differences found`, 640, 76, 16, 'rgba(22,32,58,0.78)', 'center', 700);

  // Clock, pressure bar, score and streak, right.
  const lowTime = game.secondsLeft <= 30;
  label(ctx, formatClock(game.secondsLeft), 1256, 34, 40, lowTime ? '#ff7a6b' : '#ffffff', 'right');
  label(ctx, 'TIME', 1256, 66, 13, '#71809f', 'right', 700);
  const barW = 248;
  roundedRect(ctx, 1256 - barW, 76, barW, 12, 6, '#263354');
  const fraction = Math.max(0, game.secondsLeft / level.seconds);
  if (fraction > 0) {
    roundedRect(ctx, 1256 - barW, 76, Math.max(12, barW * fraction), 12, 6,
      lowTime ? '#e23b3b' : fraction < 0.45 ? '#ffb020' : '#18c964');
  }
  label(ctx, `SCORE ${game.score}`, 952, 34, 24, '#ffd166', 'right');
  if (game.streak >= 2) {
    label(ctx, `STREAK x${game.streak}`, 952, 64, 19, '#ff9d5c', 'right');
  } else if (game.mistakes > 0) {
    label(ctx, `${game.mistakes} miss${game.mistakes === 1 ? '' : 'es'} · -5s each`, 952, 64, 16, '#8d99bd', 'right', 600);
  }
}

function drawFooter(ctx, game) {
  label(ctx, 'Click either picture', 24, LEVEL_DOT_Y, 16, '#8d99bd', 'left', 600);
  // Level dots, clickable, ticked once finished.
  LEVELS.forEach((level, index) => {
    const x = LEVEL_DOT_X0 + index * LEVEL_DOT_GAP;
    const active = index === game.levelIndex;
    circle(ctx, x, LEVEL_DOT_Y, active ? 14 : 11, active ? '#ffd166' : '#263354');
    label(ctx, game.finishedLevels.has(index) ? '✓' : String(index + 1), x, LEVEL_DOT_Y + 1, 14,
      active ? '#16203a' : '#aebadd');
  });
  label(ctx, 'H hint · R restart · 1-5 scene · ←/→ scene', 640, LEVEL_DOT_Y, 16, '#71809f', 'center', 600);

  // Hint button with pips and cooldown sweep.
  const ready = game.hintsLeft > 0 && game.hintCooldown <= 0 && game.phase === 'playing';
  roundedRect(ctx, HINT_BUTTON.x, HINT_BUTTON.y, HINT_BUTTON.w, HINT_BUTTON.h, 9,
    ready ? '#ffb020' : '#263354');
  if (!ready && game.hintCooldown > 0 && game.hintsLeft > 0) {
    const swept = 1 - game.hintCooldown / 18;
    roundedRect(ctx, HINT_BUTTON.x, HINT_BUTTON.y, HINT_BUTTON.w * swept, HINT_BUTTON.h, 9, '#3d4f7d');
  }
  const pips = '●'.repeat(game.hintsLeft) + '○'.repeat(Math.max(0, currentLevel(game).hints - game.hintsLeft));
  label(ctx, `HINT ${pips}  (H)`, HINT_BUTTON.x + HINT_BUTTON.w / 2, HINT_BUTTON.y + 16, 17,
    ready ? '#16203a' : '#8d99bd');
}

function drawNoteToast(ctx, game) {
  if (game.noteAge > 2.6 || game.lastNote === '') return;
  const fade = game.noteAge < 0.2 ? game.noteAge / 0.2 : Math.min(1, (2.6 - game.noteAge) / 0.5);
  ctx.save();
  ctx.globalAlpha = Math.max(0, fade);
  const text = `Found: ${game.lastNote}`;
  ctx.font = '700 20px "Trebuchet MS", "Segoe UI", system-ui, sans-serif';
  const w = ctx.measureText(text).width + 44;
  roundedRect(ctx, 640 - w / 2, PANEL.top + PANEL.height - 52, w, 40, 20, 'rgba(16,24,46,0.92)');
  label(ctx, text, 640, PANEL.top + PANEL.height - 31, 20, '#c9f5d8');
  ctx.restore();
}

function drawStar(ctx, x, y, r, filled) {
  const points = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const radius = i % 2 === 0 ? r : r * 0.45;
    points.push([x + Math.cos(angle) * radius, y + Math.sin(angle) * radius]);
  }
  polygon(ctx, points, filled ? '#ffd166' : '#3d4f7d');
}

function drawEndCard(ctx, game) {
  const won = game.phase === PHASE_WON;
  ctx.fillStyle = 'rgba(10,15,30,0.55)';
  ctx.fillRect(0, PANEL.top, VIEW.width, PANEL.height);
  const cardX = 360;
  const cardY = 196;
  const cardW = 560;
  const cardH = 392;
  roundedRect(ctx, cardX, cardY, cardW, cardH, 26, '#16203a');
  ctx.strokeStyle = won ? '#18c964' : '#e23b3b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 26);
  ctx.stroke();
  const level = currentLevel(game);
  if (won) {
    const stars = starRating(game);
    for (let i = 0; i < 3; i += 1) drawStar(ctx, 640 + (i - 1) * 86, cardY + 74, 36, i < stars);
    label(ctx, 'SCENE COMPLETE!', 640, cardY + 140, 42, '#ffffff');
    label(ctx, `Every difference in ${level.name} found`, 640, cardY + 178, 19, '#aebadd', 'center', 600);
    label(ctx, `${formatClock(game.secondsLeft)} to spare · ${game.mistakes} misses · best streak x${Math.max(game.bestStreak, 1)}`,
      640, cardY + 216, 19, '#c9d4f2', 'center', 600);
    label(ctx, `SCORE ${game.score}`, 640, cardY + 262, 34, '#ffd166');
    const isLast = game.levelIndex === LEVELS.length - 1;
    roundedRect(ctx, 490, cardY + 300, 300, 54, 14, '#18c964');
    label(ctx, isLast ? 'PLAY AGAIN  (Enter)' : 'NEXT SCENE  (Enter)', 640, cardY + 328, 22, '#0d2b1a');
  } else {
    label(ctx, 'OUT OF TIME', 640, cardY + 84, 44, '#ffffff');
    label(ctx, `${remainingCount(game)} difference${remainingCount(game) === 1 ? '' : 's'} still hiding in ${level.name}`,
      640, cardY + 132, 20, '#aebadd', 'center', 600);
    label(ctx, `You found ${game.found.size} of ${level.differences.length}`, 640, cardY + 176, 24, '#c9d4f2');
    label(ctx, `SCORE ${game.score}`, 640, cardY + 232, 34, '#ffd166');
    roundedRect(ctx, 490, cardY + 282, 300, 54, 14, '#ffb020');
    label(ctx, 'TRY AGAIN  (R)', 640, cardY + 310, 22, '#3a2a08');
  }
}

/** Paint the frame, panels' borders and all HUD over the two pictures. */
export function drawHud(ctx, game, now) {
  for (const x of [PANEL_LEFT_X, PANEL_RIGHT_X]) {
    ctx.strokeStyle = '#e8ecf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(x - 2, PANEL.top - 2, PANEL.width + 4, PANEL.height + 4, 16);
    ctx.stroke();
  }
  // "ORIGINAL" / "CHANGED" tabs so the pair reads instantly.
  roundedRect(ctx, PANEL_LEFT_X + 14, PANEL.top + 12, 118, 30, 9, 'rgba(16,24,46,0.82)');
  label(ctx, 'ORIGINAL', PANEL_LEFT_X + 73, PANEL.top + 28, 16, '#ffffff');
  roundedRect(ctx, PANEL_RIGHT_X + PANEL.width - 132, PANEL.top + 12, 118, 30, 9, 'rgba(16,24,46,0.82)');
  label(ctx, 'CHANGED', PANEL_RIGHT_X + PANEL.width - 73, PANEL.top + 28, 16, '#ffd166');
  drawTopBar(ctx, game, now);
  drawFooter(ctx, game);
  drawNoteToast(ctx, game);
  if (game.phase === PHASE_WON || game.phase === PHASE_TIME_UP) drawEndCard(ctx, game);
}

/** A thin divider spine between the pictures with a magnifier glyph. */
export function drawSpine(ctx) {
  const x = (PANEL_LEFT_X + PANEL.width + PANEL_RIGHT_X) / 2;
  strokeLine(ctx, x, PANEL.top + 30, x, PANEL.top + PANEL.height - 30, '#263354', 3);
  circle(ctx, x, PANEL.top + PANEL.height / 2 - 8, 15, '#16203a');
  ctx.beginPath();
  ctx.arc(x, PANEL.top + PANEL.height / 2 - 8, 11, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.stroke();
  strokeLine(ctx, x + 8, PANEL.top + PANEL.height / 2 + 1, x + 17, PANEL.top + PANEL.height / 2 + 12, '#ffd166', 5);
}
