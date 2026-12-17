// Scene 2 — The Clockmaker's Bench.
// A lamplit workshop wall: shelf clocks, one great pendulum clock, a pinned
// blueprint, a moonlit window and a bench crowded with gears and tools.

import {
  circle, ellipse, fillRect, glow, label, polygon, roundedRect,
  seeded, strokeCircle, strokeLine, verticalGradient,
} from './painting-helpers.js';

function clockFace(ctx, x, y, r, face, rim, hourAngle, minuteAngle) {
  circle(ctx, x, y, r, rim);
  circle(ctx, x, y, r - 6, face);
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = (tick / 12) * Math.PI * 2;
    const inner = r - (tick % 3 === 0 ? 16 : 12);
    strokeLine(ctx,
      x + Math.sin(angle) * inner, y - Math.cos(angle) * inner,
      x + Math.sin(angle) * (r - 8), y - Math.cos(angle) * (r - 8),
      '#3a2e28', tick % 3 === 0 ? 3.4 : 2);
  }
  strokeLine(ctx, x, y, x + Math.sin(hourAngle) * (r - 24), y - Math.cos(hourAngle) * (r - 24), '#2c211c', 5);
  strokeLine(ctx, x, y, x + Math.sin(minuteAngle) * (r - 14), y - Math.cos(minuteAngle) * (r - 14), '#2c211c', 3.4);
  circle(ctx, x, y, 4.5, '#b8862e');
}

function gear(ctx, x, y, r, teeth, colour, hole = '#241a16') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = colour;
  for (let tooth = 0; tooth < teeth; tooth += 1) {
    ctx.save();
    ctx.rotate((tooth / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.16, -r * 1.18, r * 0.32, r * 0.34);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
  ctx.fillStyle = hole;
  ctx.fill();
  for (let spoke = 0; spoke < 4; spoke += 1) {
    const angle = (spoke / 4) * Math.PI * 2 + 0.4;
    circle(ctx, Math.cos(angle) * r * 0.66, Math.sin(angle) * r * 0.66, r * 0.17, hole);
  }
  ctx.restore();
}

function jar(ctx, x, y, w, h, contents, lid) {
  roundedRect(ctx, x, y, w, h, 7, 'rgba(196,226,232,0.30)');
  roundedRect(ctx, x + 4, y + h * 0.42, w - 8, h * 0.54, 5, contents);
  strokeLine(ctx, x + 8, y + 8, x + 8, y + h - 12, 'rgba(255,255,255,0.55)', 4);
  if (lid) roundedRect(ctx, x - 2, y - 10, w + 4, 13, 4, '#8a5a33');
}

export function paintClockmaker(ctx, diffs) {
  const W = 604;
  // --- wall and floor ---
  ctx.fillStyle = verticalGradient(ctx, 0, 656, [[0, '#274b4a'], [0.7, '#1d3a3d'], [1, '#16292e']]);
  ctx.fillRect(0, 0, W, 656);
  const wallpaper = seeded(23);
  for (let i = 0; i < 70; i += 1) {
    circle(ctx, wallpaper() * W, wallpaper() * 470, 2.2, 'rgba(255,225,170,0.10)');
  }
  fillRect(ctx, 0, 596, W, 60, '#3a2a20');
  for (let plank = 0; plank < 8; plank += 1) {
    strokeLine(ctx, plank * 80, 596, plank * 80 - 24, 656, 'rgba(0,0,0,0.3)', 3);
  }

  // --- window with the moon, top right ---
  roundedRect(ctx, 456, 44, 116, 150, 8, '#101d33');
  const stars = seeded(9);
  for (let i = 0; i < 22; i += 1) circle(ctx, 464 + stars() * 100, 52 + stars() * 132, 1.8, '#dfe9ff');
  glow(ctx, 512, 104, 46, 'rgba(230,238,255,0.5)');
  circle(ctx, 512, 104, 25, '#f4ecd8');
  if (!diffs.has('c-moon')) circle(ctx, 526, 96, 21, '#101d33'); // crescent shadow
  strokeLine(ctx, 514, 44, 514, 194, '#5d4028', 7);
  strokeLine(ctx, 456, 119, 572, 119, '#5d4028', 7);
  ctx.strokeStyle = '#5d4028';
  ctx.lineWidth = 9;
  ctx.strokeRect(456, 44, 116, 150);
  polygon(ctx, [[448, 44], [478, 44], [470, 150], [448, 168]], '#7a2e35');
  polygon(ctx, [[580, 44], [550, 44], [558, 150], [580, 168]], '#7a2e35');

  // --- shelf of small clocks, top left ---
  fillRect(ctx, 30, 142, 196, 12, '#5d4028');
  fillRect(ctx, 44, 154, 10, 22, '#4a3220');
  fillRect(ctx, 202, 154, 10, 22, '#4a3220');
  clockFace(ctx, 70, 104, 34, '#f2e4c8', '#8a5a33', 5.2, 1.1);
  clockFace(ctx, 140, 98, 40, diffs.has('c-shelf-clock') ? '#f6b8c9' : '#f2e4c8', '#5d4028', 2.4, 4.4);
  clockFace(ctx, 202, 110, 28, '#dfe8dd', '#8a5a33', 0.6, 3.0);
  // Books beside the clocks.
  const bookColours = ['#a63d40', '#2e6f6a', '#d9a441', '#4a5d8f'];
  bookColours.forEach((colour, index) => {
    fillRect(ctx, 34 + index * 15, 196, 13, 52 - (index % 2) * 7, colour);
    fillRect(ctx, 34 + index * 15, 204, 13, 4, 'rgba(255,240,200,0.7)');
  });
  fillRect(ctx, 28, 248, 84, 10, '#5d4028');

  // --- the great pendulum clock, centre ---
  roundedRect(ctx, 240, 58, 124, 300, 14, '#5d3a22');
  roundedRect(ctx, 250, 68, 104, 280, 10, '#6e472a');
  clockFace(ctx, 302, 150, 52, '#f6ead0', '#3f2817',
    5.55, diffs.has('c-big-clock') ? 2.6 : 0.55);
  roundedRect(ctx, 272, 216, 60, 118, 8, 'rgba(20,26,30,0.72)');
  strokeLine(ctx, 302, 222, 302, 268, '#c9a86a', 4);
  circle(ctx, 302, 282, 17, diffs.has('c-pendulum') ? '#cfd6dd' : '#d9a441');
  circle(ctx, 296, 276, 5, 'rgba(255,255,255,0.65)');
  gear(ctx, 286, 240, 13, 9, '#a9762e', '#141a1e');
  gear(ctx, 320, 238, 10, 8, '#8a5f24', '#141a1e');
  label(ctx, 'EST. 1894', 302, 346, 15, '#e8cf9e');

  // --- pinned blueprint, left ---
  ctx.save();
  ctx.translate(148, 300);
  ctx.rotate(-0.035);
  fillRect(ctx, -62, -78, 124, 156, '#e9dfc8');
  fillRect(ctx, -62, -78, 124, 20, '#d8c9a6');
  label(ctx, 'No. 7 ESCAPEMENT', 0, -68, 11.5, '#5d4a30');
  strokeCircle(ctx, -18, -6, 34, '#7a6440', 2.6);
  if (!diffs.has('c-blueprint')) strokeCircle(ctx, -18, -6, 20, '#7a6440', 2.2);
  strokeCircle(ctx, 34, 34, 20, '#7a6440', 2.4);
  strokeLine(ctx, -18, -6, 34, 34, '#7a6440', 2);
  for (let line = 0; line < 3; line += 1) {
    strokeLine(ctx, -48, 52 + line * 11, 30 - line * 14, 52 + line * 11, '#a08a5e', 2.4);
  }
  circle(ctx, -52, -70, 5, '#c93b3b');
  circle(ctx, 52, -70, 5, '#c93b3b');
  ctx.restore();

  // --- wall gears and a hanging key, right ---
  gear(ctx, 452, 268, 34, 12, '#b8862e', '#1d3a3d');
  gear(ctx, 512, 312, 24, 10, '#8a5f24', '#1d3a3d');
  gear(ctx, 428, 330, 17, 9, '#d9a441', '#1d3a3d');
  strokeLine(ctx, 556, 224, 556, 282, '#c9a86a', 3);
  strokeCircle(ctx, 556, 296, 13, '#c9a86a', 5);
  strokeLine(ctx, 556, 309, 556, 338, '#c9a86a', 6);
  strokeLine(ctx, 556, 326, 570, 326, '#c9a86a', 6);
  strokeLine(ctx, 556, 338, 568, 338, '#c9a86a', 6);

  // --- workbench ---
  fillRect(ctx, 18, 470, 568, 22, '#7a5133');
  fillRect(ctx, 18, 492, 568, 104, '#5d3d26');
  for (let drawer = 0; drawer < 3; drawer += 1) {
    roundedRect(ctx, 40 + drawer * 188, 508, 164, 70, 6, '#6b472c');
    roundedRect(ctx, 96 + drawer * 188, 536, 52, 12, 6, '#c9a86a');
  }
  // Bench lamp, left.
  glow(ctx, 118, 420, 86, 'rgba(255,205,120,0.55)');
  strokeLine(ctx, 52, 470, 78, 408, '#2c211c', 8);
  strokeLine(ctx, 78, 408, 116, 392, '#2c211c', 8);
  polygon(ctx, [[86, 414], [112, 372], [146, 388], [128, 424]], diffs.has('c-lamp') ? '#c0392b' : '#1e7a5a');
  circle(ctx, 118, 412, 11, '#ffe6ae');
  ellipse(ctx, 52, 472, 30, 8, '#2c211c');

  // Open clock movement on a stand, centre bench.
  gear(ctx, 262, 424, 30, 12, '#c9973f', '#3a2a20');
  gear(ctx, 312, 442, 21, 10, '#a9762e', '#3a2a20');
  gear(ctx, 238, 456, 15, 9, '#d9a441', '#3a2a20');
  strokeLine(ctx, 262, 454, 252, 472, '#3a2a20', 6);
  strokeLine(ctx, 262, 454, 274, 472, '#3a2a20', 6);
  // Magnifier resting on the bench.
  strokeCircle(ctx, 356, 446, 21, '#c9a86a', 5);
  circle(ctx, 356, 446, 18, 'rgba(190,225,235,0.30)');
  strokeLine(ctx, 370, 462, 394, 478, '#5d3a22', 8);

  // Screwdrivers in a pot.
  polygon(ctx, [[372, 470], [414, 470], [408, 428], [378, 428]], '#7a2e35');
  const handles = ['#2e6f6a', diffs.has('c-tool') ? '#2e5fa3' : '#c0392b', '#d9a441'];
  handles.forEach((colour, index) => {
    const x = 382 + index * 12;
    strokeLine(ctx, x, 430, x - 4 + index * 4, 398, '#cfd6dd', 4);
    roundedRect(ctx, x - 9 + index * 4, 376, 11, 26, 5, colour);
  });

  // Jars of screws and springs, right bench.
  jar(ctx, 440, 414, 52, 56, '#8f9aa3', !diffs.has('c-jar'));
  jar(ctx, 502, 428, 44, 42, '#b8862e', true);
  jar(ctx, 548, 438, 36, 32, '#7a8b99', true);
  // Oil can and a teacup.
  polygon(ctx, [[150, 470], [182, 470], [176, 434], [156, 434]], '#8a5f24');
  strokeLine(ctx, 172, 436, 198, 414, '#8a5f24', 5);
  circle(ctx, 166, 428, 7, '#6e4a1c');
  ellipse(ctx, 212, 466, 22, 7, '#e9dfc8');
  polygon(ctx, [[196, 444], [228, 444], [222, 464], [202, 464]], '#e9dfc8');
  ellipse(ctx, 212, 446, 15, 4, '#7a4a2b');

  // --- foreground gear pile on the floorboards ---
  gear(ctx, 128, 630, 34, 12, '#a9762e', '#241a16');
  gear(ctx, 188, 640, 24, 10, '#c9973f', '#241a16');
  if (diffs.has('c-gear')) gear(ctx, 202, 606, 19, 9, '#d9a441', '#241a16');
  gear(ctx, 452, 634, 27, 11, '#8a5f24', '#241a16');
  gear(ctx, 512, 642, 19, 9, '#b8862e', '#241a16');
  // Scattered screws.
  const screws = seeded(31);
  for (let i = 0; i < 14; i += 1) {
    const x = 250 + screws() * 170;
    const y = 616 + screws() * 30;
    strokeLine(ctx, x, y, x + 9, y + 3, '#cfd6dd', 3);
    circle(ctx, x, y, 3, '#9aa5ad');
  }
}
