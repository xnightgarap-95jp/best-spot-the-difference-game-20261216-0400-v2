// The rings drawn over the twin pictures: thick high-contrast markers on
// found differences (mirrored on both pictures), a pulsing hint ring, and
// a red cross flash where a wrong click landed.

import { RULES } from './config.js';
import { currentLevel } from './game-state.js';
import { circle, strokeCircle, strokeLine } from './painting-helpers.js';

/**
 * One found marker: a white halo ring under a bright green ring, so it
 * stays readable over any scene colour, plus a small filled tick badge
 * at the top-right of the ring. `pop` scales it during the pop-in.
 */
export function drawFoundRing(ctx, x, y, radius, pop = 1) {
  const r = (radius + 8) * pop;
  strokeCircle(ctx, x, y, r, 'rgba(255,255,255,0.95)', 11);
  strokeCircle(ctx, x, y, r, '#18c964', 6);
  const badgeX = x + r * 0.72;
  const badgeY = y - r * 0.72;
  circle(ctx, badgeX, badgeY, 13, '#18c964');
  circle(ctx, badgeX, badgeY, 13, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 13, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  strokeLine(ctx, badgeX - 6, badgeY, badgeX - 1.5, badgeY + 5, '#ffffff', 3.6);
  strokeLine(ctx, badgeX - 1.5, badgeY + 5, badgeX + 7, badgeY - 5, '#ffffff', 3.6);
}

/** Pulsing amber ring for the active hint, with corner brackets. */
export function drawHintRing(ctx, x, y, radius, age) {
  const pulse = 1 + Math.sin(age * 7) * 0.07;
  const r = (radius + 22) * pulse;
  const fade = Math.min(1, (RULES.hintPulseSeconds - age) / 0.5);
  ctx.save();
  ctx.globalAlpha = Math.max(0, fade);
  strokeCircle(ctx, x, y, r, 'rgba(20,16,8,0.55)', 12);
  strokeCircle(ctx, x, y, r, '#ffb020', 7);
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const cx = x + dx * (r + 12);
    const cy = y + dy * (r + 12);
    strokeLine(ctx, cx, cy, cx - dx * 20, cy, '#ffb020', 6);
    strokeLine(ctx, cx, cy, cx, cy - dy * 20, '#ffb020', 6);
  }
  ctx.restore();
}

/** Red cross where a wrong click landed; fades and shrinks. */
export function drawWrongMark(ctx, x, y, age) {
  const t = age / 0.7;
  const size = 20 * (1 - t * 0.35);
  ctx.save();
  ctx.globalAlpha = 1 - t;
  strokeLine(ctx, x - size, y - size, x + size, y + size, '#ffffff', 11);
  strokeLine(ctx, x + size, y - size, x - size, y + size, '#ffffff', 11);
  strokeLine(ctx, x - size, y - size, x + size, y + size, '#e23b3b', 6.5);
  strokeLine(ctx, x + size, y - size, x - size, y + size, '#e23b3b', 6.5);
  ctx.restore();
}

/**
 * Draw every marker for one picture. `originX/originY` is the panel's
 * top-left in canvas coordinates; difference positions are panel-local.
 */
export function drawPanelMarkers(ctx, game, originX, originY) {
  const level = currentLevel(game);
  for (const difference of level.differences) {
    const age = game.found.get(difference.id);
    if (age === undefined) continue;
    const popT = Math.min(1, age / RULES.markerGrowSeconds);
    const pop = 0.55 + 0.45 * (1 - Math.pow(1 - popT, 3)) + Math.sin(popT * Math.PI) * 0.12;
    drawFoundRing(ctx, originX + difference.x, originY + difference.y, difference.radius, pop);
  }
  if (game.hintTarget !== null) {
    const target = level.differences.find((d) => d.id === game.hintTarget);
    if (target) drawHintRing(ctx, originX + target.x, originY + target.y, target.radius, game.hintAge);
  }
  if (game.wrongMark !== null) {
    drawWrongMark(ctx, originX + game.wrongMark.x, originY + game.wrongMark.y, game.wrongMark.age);
  }
}
