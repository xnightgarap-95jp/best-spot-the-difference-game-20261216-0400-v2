// Mouse and keyboard input, translated into game actions.
// Clicks land on either picture (both are valid targets), on the hint
// button, or on a level dot. Keys: H hint, R restart, 1-5 scene,
// Left/Right scene, Enter for the next scene after a win.

import { PANEL, PANEL_LEFT_X, PANEL_RIGHT_X, VIEW } from './config.js';
import { HINT_BUTTON, LEVEL_DOT_GAP, LEVEL_DOT_X0, LEVEL_DOT_Y } from './hud.js';
import { LEVELS } from './levels.js';

/** Convert a pointer event to 1280x800 logical canvas coordinates. */
function logicalPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

/**
 * Wire input to the callbacks supplied by main.js:
 * onPanelClick(x, y) panel-local, onHint(), onRestart(), onLevel(index),
 * onConfirm() for Enter.
 */
export function createInput(canvas, callbacks) {
  canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = logicalPoint(canvas, event);
    for (const originX of [PANEL_LEFT_X, PANEL_RIGHT_X]) {
      if (x >= originX && x <= originX + PANEL.width && y >= PANEL.top && y <= PANEL.top + PANEL.height) {
        callbacks.onPanelClick(x - originX, y - PANEL.top);
        return;
      }
    }
    if (x >= HINT_BUTTON.x && x <= HINT_BUTTON.x + HINT_BUTTON.w
      && y >= HINT_BUTTON.y && y <= HINT_BUTTON.y + HINT_BUTTON.h) {
      callbacks.onHint();
      return;
    }
    for (let index = 0; index < LEVELS.length; index += 1) {
      const dotX = LEVEL_DOT_X0 + index * LEVEL_DOT_GAP;
      if (Math.hypot(x - dotX, y - LEVEL_DOT_Y) <= 17) {
        callbacks.onLevel(index);
        return;
      }
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'h') callbacks.onHint();
    else if (key === 'r') callbacks.onRestart();
    else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      callbacks.onConfirm();
    } else if (key >= '1' && key <= String(LEVELS.length)) {
      callbacks.onLevel(Number(key) - 1);
    } else if (key === 'arrowright') callbacks.onStep(1);
    else if (key === 'arrowleft') callbacks.onStep(-1);
  });
}
