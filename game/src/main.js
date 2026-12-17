// Second Look — boot, the frame loop and picture rendering.
// The two pictures are the same procedural painting; the right one is
// painted with the level's full difference set switched on. Both are
// clipped to their rounded panel so no scene ever paints outside its box.
//
// ?shot=cover|harder|pressure|won stages that screenshot scene (see
// shots.js), paints it twice and sets window.__shotReady.

import { PANEL, PANEL_LEFT_X, PANEL_RIGHT_X, VIEW } from './config.js';
import {
  PHASE_WON, clickAt, createGame, currentLevel, startLevel, tick, useHint,
} from './game-state.js';
import { drawHud, drawSpine } from './hud.js';
import { createInput } from './input.js';
import { drawPanelMarkers } from './markers.js';
import { paintBakery } from './scene-bakery.js';
import { paintClockmaker } from './scene-clockmaker.js';
import { paintGarden } from './scene-garden.js';
import { paintHarbour } from './scene-harbour.js';
import { paintPlatform } from './scene-platform.js';
import { playFound, playHint, playTimeUp, playWin, playWrong } from './audio.js';
import { stageShot } from './shots.js';

const PAINTERS = {
  harbour: paintHarbour,
  clockmaker: paintClockmaker,
  garden: paintGarden,
  platform: paintPlatform,
  bakery: paintBakery,
};
const NO_DIFFERENCES = new Set();

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

const game = createGame();
let announcedPhase = game.phase;

function paintPicture(originX, differences) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(originX, PANEL.top, PANEL.width, PANEL.height, 14);
  ctx.clip();
  ctx.translate(originX, PANEL.top);
  PAINTERS[currentLevel(game).id](ctx, differences);
  ctx.restore();
}

function draw(now) {
  ctx.fillStyle = '#10182e';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const allDifferences = new Set(currentLevel(game).differences.map((d) => d.id));
  paintPicture(PANEL_LEFT_X, NO_DIFFERENCES);
  paintPicture(PANEL_RIGHT_X, allDifferences);
  drawPanelMarkers(ctx, game, PANEL_LEFT_X, PANEL.top);
  drawPanelMarkers(ctx, game, PANEL_RIGHT_X, PANEL.top);
  drawSpine(ctx);
  drawHud(ctx, game, now);
}

function announce() {
  if (game.phase === announcedPhase) return;
  announcedPhase = game.phase;
  if (game.phase === PHASE_WON) {
    status.textContent = `Scene complete. Score ${game.score}. Press Enter for the next scene.`;
  } else if (game.phase === 'time-up') {
    status.textContent = 'Out of time. Press R to try again.';
  }
}

function goToLevel(index) {
  startLevel(game, index);
  announcedPhase = game.phase;
  status.textContent = `${currentLevel(game).name}. Find ${currentLevel(game).differences.length} differences.`;
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

if (shot !== null) {
  stageShot(shot, game);
  let painted = 0;
  const paint = () => {
    draw(1.25); // fixed clock so the urgent-counter blink is deterministic
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  };
  requestAnimationFrame(paint);
} else {
  createInput(canvas, {
    onPanelClick(x, y) {
      const result = clickAt(game, x, y);
      if (result === 'found') {
        if (game.phase === PHASE_WON) playWin();
        else playFound(game.streak);
        status.textContent = `Found: ${game.lastNote}.`;
      } else if (result === 'wrong') {
        playWrong();
        if (game.phase === 'time-up') playTimeUp();
        status.textContent = 'Not a difference. Five seconds lost.';
      }
    },
    onHint() {
      if (useHint(game)) {
        playHint();
        status.textContent = 'Hint ring shown on one remaining difference.';
      }
    },
    onRestart() {
      goToLevel(game.levelIndex);
    },
    onLevel(index) {
      goToLevel(index);
    },
    onStep(direction) {
      goToLevel(game.levelIndex + direction);
    },
    onConfirm() {
      if (game.phase === PHASE_WON) {
        goToLevel(game.levelIndex >= 4 ? 0 : game.levelIndex + 1);
      } else if (game.phase === 'time-up') {
        goToLevel(game.levelIndex);
      }
    },
  });
  status.textContent = `${currentLevel(game).name}. Find ${currentLevel(game).differences.length} differences.`;
  let last = performance.now();
  const frame = (nowMs) => {
    const dt = Math.min(0.1, (nowMs - last) / 1000);
    last = nowMs;
    tick(game, dt);
    announce();
    draw(nowMs / 1000);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
