// Scene 1 — Harbour Market at Dusk.
// Layered procedural painting: dusk sky, lighthouse, sea with three boats,
// then a crowded market dock. `diffs` is the set of difference ids active on
// this picture (empty for the left picture, full for the right).

import {
  circle, ellipse, fillRect, glow, label, polygon, roundedRect,
  seeded, strokeCircle, strokeLine, verticalGradient,
} from './painting-helpers.js';

function gull(ctx, x, y, scale, colour) {
  ctx.beginPath();
  ctx.moveTo(x - 18 * scale, y);
  ctx.quadraticCurveTo(x - 6 * scale, y - 10 * scale, x, y);
  ctx.quadraticCurveTo(x + 6 * scale, y - 10 * scale, x + 18 * scale, y);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.4 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function lantern(ctx, x, y, colour, glowColour) {
  glow(ctx, x, y, 34, glowColour);
  strokeLine(ctx, x, y - 26, x, y - 13, '#2c2137', 2.5);
  ellipse(ctx, x, y, 13, 16, colour);
  strokeLine(ctx, x - 13, y, x + 13, y, 'rgba(44,33,55,0.55)', 2);
  fillRect(ctx, x - 6, y - 19, 12, 5, '#2c2137');
  fillRect(ctx, x - 6, y + 14, 12, 5, '#2c2137');
}

function boat(ctx, x, y, scale, hull, stripe) {
  // Mast and sails.
  strokeLine(ctx, x, y - 118 * scale, x, y + 6 * scale, '#4a3226', 5 * scale);
  polygon(ctx, [[x + 4 * scale, y - 112 * scale], [x + 4 * scale, y - 8 * scale], [x + 62 * scale, y - 8 * scale]], '#fdf3dd');
  polygon(ctx, [[x - 4 * scale, y - 104 * scale], [x - 4 * scale, y - 8 * scale], [x - 50 * scale, y - 8 * scale]], '#f6e3c2');
  // The coloured band across the main sail.
  polygon(ctx, [
    [x + 4 * scale, y - 58 * scale], [x + 34 * scale, y - 58 * scale],
    [x + 46 * scale, y - 34 * scale], [x + 4 * scale, y - 34 * scale],
  ], stripe);
  polygon(ctx, [[x + 2 * scale, y - 118 * scale], [x + 30 * scale, y - 108 * scale], [x + 2 * scale, y - 98 * scale]], '#e4572e');
  // Hull with a painted waterline.
  polygon(ctx, [
    [x - 72 * scale, y], [x + 78 * scale, y], [x + 54 * scale, y + 30 * scale], [x - 48 * scale, y + 30 * scale],
  ], hull);
  fillRect(ctx, x - 66 * scale, y + 3 * scale, 138 * scale, 6 * scale, '#fdf3dd');
  ellipse(ctx, x, y + 40 * scale, 74 * scale, 8 * scale, 'rgba(255,214,165,0.35)');
}

function stall(ctx, x, awningA, awningB, goods) {
  const top = 448;
  // Counter and posts.
  fillRect(ctx, x, top + 62, 168, 96, '#6b4632');
  fillRect(ctx, x, top + 62, 168, 14, '#8a5f42');
  for (let plank = 0; plank < 5; plank += 1) {
    strokeLine(ctx, x + 8, top + 92 + plank * 15, x + 160, top + 92 + plank * 15, 'rgba(0,0,0,0.18)', 2);
  }
  fillRect(ctx, x + 4, top - 6, 9, 76, '#4a3226');
  fillRect(ctx, x + 155, top - 6, 9, 76, '#4a3226');
  // Striped awning with a scalloped edge.
  for (let stripe = 0; stripe < 8; stripe += 1) {
    polygon(ctx, [
      [x - 8 + stripe * 23, top + 16], [x + 15 + stripe * 23, top + 16],
      [x + 8 + stripe * 23, top - 22], [x - 1 + stripe * 23, top - 22],
    ], stripe % 2 === 0 ? awningA : awningB);
    circle(ctx, x + 3 + stripe * 23, top + 17, 11, stripe % 2 === 0 ? awningA : awningB);
  }
  goods(ctx, x, top);
}

function crate(ctx, x, y, w, h, fill) {
  fillRect(ctx, x, y, w, h, '#9a6b45');
  fillRect(ctx, x, y, w, 10, '#b07f52');
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, 'rgba(0,0,0,0.22)', 3);
  strokeLine(ctx, x + 4, y, x + 4, y + h, 'rgba(0,0,0,0.22)', 3);
  strokeLine(ctx, x + w - 4, y, x + w - 4, y + h, 'rgba(0,0,0,0.22)', 3);
  if (fill) fill(ctx, x, y, w);
}

function fish(ctx, x, y, colour, flip = 1) {
  ellipse(ctx, x, y, 22, 9, colour);
  polygon(ctx, [[x - 20 * flip, y], [x - 34 * flip, y - 10], [x - 34 * flip, y + 10]], colour);
  circle(ctx, x + 12 * flip, y - 2, 2.6, '#1d2733');
}

function barrel(ctx, x, y, colour) {
  ellipse(ctx, x, y - 34, 30, 9, '#a9764f');
  fillRect(ctx, x - 30, y - 34, 60, 68, colour);
  ellipse(ctx, x, y + 34, 30, 9, colour);
  strokeLine(ctx, x - 30, y - 12, x + 30, y - 12, '#3c2a1e', 5);
  strokeLine(ctx, x - 30, y + 16, x + 30, y + 16, '#3c2a1e', 5);
}

function cat(ctx, x, y, coat, belly) {
  ellipse(ctx, x, y, 26, 17, coat); // body loafing on the barrel
  circle(ctx, x + 22, y - 12, 14, coat); // head
  polygon(ctx, [[x + 12, y - 22], [x + 16, y - 34], [x + 22, y - 23]], coat);
  polygon(ctx, [[x + 26, y - 24], [x + 33, y - 34], [x + 35, y - 21]], coat);
  ellipse(ctx, x + 4, y + 4, 16, 10, belly);
  ctx.beginPath(); // tail curled around the barrel edge
  ctx.moveTo(x - 24, y + 4);
  ctx.quadraticCurveTo(x - 42, y + 18, x - 30, y + 34);
  ctx.strokeStyle = coat;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();
  circle(ctx, x + 27, y - 13, 2.2, '#14202b');
  strokeLine(ctx, x + 33, y - 8, x + 44, y - 10, 'rgba(255,255,255,0.7)', 1.6);
  strokeLine(ctx, x + 33, y - 6, x + 44, y - 4, 'rgba(255,255,255,0.7)', 1.6);
}

export function paintHarbour(ctx, diffs) {
  const W = 604;
  // --- sky ---
  ctx.fillStyle = verticalGradient(ctx, 0, 340, [
    [0, '#3b2d63'], [0.45, '#9c4a6e'], [0.78, '#e87a4e'], [1, '#f7b267'],
  ]);
  ctx.fillRect(0, 0, W, 345);
  glow(ctx, 452, 268, 120, 'rgba(255,190,110,0.55)');
  circle(ctx, 452, 268, 44, '#ffd9a0');
  circle(ctx, 452, 268, 36, '#ffe9c4');
  // Clouds catching the last light.
  for (const [cx, cy, s, tone] of [
    [96, 120, 1, 'rgba(255,183,165,0.85)'], [250, 74, 0.8, 'rgba(240,160,170,0.8)'],
    [392, 150, 0.9, 'rgba(255,196,160,0.8)'], [140, 196, 0.7, 'rgba(226,140,150,0.75)'],
  ]) {
    ellipse(ctx, cx, cy, 52 * s, 15 * s, tone);
    ellipse(ctx, cx + 30 * s, cy - 10 * s, 34 * s, 13 * s, tone);
    ellipse(ctx, cx - 34 * s, cy - 6 * s, 30 * s, 11 * s, tone);
  }
  // Gulls.
  if (!diffs.has('h-gull')) gull(ctx, 118, 86, 1.15, '#2c2137');
  gull(ctx, 196, 58, 0.85, '#3a2b4a');
  gull(ctx, 330, 104, 0.95, '#2c2137');
  gull(ctx, 70, 158, 0.7, '#4a3560');
  // Distant headland.
  polygon(ctx, [[0, 345], [0, 300], [90, 272], [190, 306], [270, 345]], '#5b3a5e');
  polygon(ctx, [[330, 345], [430, 298], [520, 322], [604, 300], [604, 345]], '#4c3157');

  // --- lighthouse on its rock ---
  polygon(ctx, [[496, 372], [522, 330], [566, 330], [592, 372]], '#3d2b4d');
  for (let band = 0; band < 5; band += 1) {
    const y = 196 + band * 27;
    const inset = band * 1.6;
    fillRect(ctx, 526 + inset, y, 36 - inset * 2, 27, band % 2 === 0 ? '#f4ead8' : '#d94f3d');
  }
  fillRect(ctx, 522, 188, 44, 10, '#2c2137');
  const lampLit = !diffs.has('h-lighthouse');
  if (lampLit) {
    glow(ctx, 542, 168, 58, 'rgba(255,214,120,0.8)');
    polygon(ctx, [[532, 168], [420, 132], [420, 196]], 'rgba(255,220,140,0.28)');
  }
  roundedRect(ctx, 528, 152, 28, 34, 4, lampLit ? '#ffd166' : '#4a4258');
  strokeLine(ctx, 542, 152, 542, 186, '#2c2137', 3);
  polygon(ctx, [[522, 152], [562, 152], [542, 130]], '#2c2137');
  roundedRect(ctx, 536, 238, 12, 18, 5, '#2c2137');

  // --- sea ---
  ctx.fillStyle = verticalGradient(ctx, 340, 478, [[0, '#7a4a72'], [0.35, '#4e4a7d'], [1, '#2e3a63']]);
  ctx.fillRect(0, 340, W, 140);
  const sparkle = seeded(41);
  for (let i = 0; i < 46; i += 1) {
    const x = 16 + sparkle() * 572;
    const y = 352 + sparkle() * 112;
    strokeLine(ctx, x, y, x + 14 + sparkle() * 22, y, 'rgba(255,205,150,0.5)', 2.4);
  }
  boat(ctx, 150, 408, 1.0, '#b23a2e', diffs.has('h-sail') ? '#1f8a8c' : '#e4572e');
  boat(ctx, 372, 432, 0.72, '#24506e', '#f2b134');
  boat(ctx, 478, 452, 0.52, '#5e3a6e', '#fdf3dd');

  // --- lantern string across the top of the market ---
  ctx.beginPath();
  ctx.moveTo(-6, 96);
  ctx.quadraticCurveTo(302, 196, 610, 92);
  ctx.strokeStyle = 'rgba(30,20,44,0.85)';
  ctx.lineWidth = 3;
  ctx.stroke();
  const lanternColours = ['#ffb84d', '#ff7a59', '#ffd166', '#ff8fab', '#ffb84d', '#ff7a59', '#ffd166'];
  lanternColours.forEach((colour, index) => {
    const t = (index + 0.5) / lanternColours.length;
    const x = -6 + 616 * t;
    const y = 96 + (196 - 96) * 2 * t * (1 - t) + (92 - 96) * t * t + 26;
    const isMiddle = index === 3;
    lantern(ctx, x, y, isMiddle && diffs.has('h-lantern') ? '#2ec4b6' : colour,
      isMiddle && diffs.has('h-lantern') ? 'rgba(46,196,182,0.55)' : 'rgba(255,190,90,0.55)');
  });

  // --- dock ---
  ctx.fillStyle = verticalGradient(ctx, 470, 656, [[0, '#7d5638'], [1, '#5d3f2a']]);
  ctx.fillRect(0, 470, W, 186);
  for (let plank = 0; plank < 7; plank += 1) {
    strokeLine(ctx, 0, 496 + plank * 26, W, 496 + plank * 26, 'rgba(0,0,0,0.22)', 3);
  }
  const grain = seeded(7);
  for (let i = 0; i < 26; i += 1) {
    const x = grain() * W;
    const y = 486 + grain() * 158;
    strokeLine(ctx, x, y, x + 30 + grain() * 50, y, 'rgba(0,0,0,0.13)', 2);
  }

  // --- market stalls ---
  stall(ctx, 22, '#1f8a8c', '#fdf3dd', (c, x, top) => {
    // Fish stall: silver fish laid on ice.
    fillRect(c, x + 12, top + 44, 144, 20, '#cfe8ef');
    fish(c, x + 44, top + 52, '#9fc6d8');
    fish(c, x + 96, top + 54, '#7fb2c9', -1);
    fish(c, x + 132, top + 50, '#b7d6e2');
    label(c, 'FISH', x + 84, top + 34, 19, '#fdf3dd');
  });
  stall(ctx, 218, diffs.has('h-awning') ? '#7b4fa6' : '#e4572e', '#fdf3dd', (c, x, top) => {
    // Fruit stall: pyramids of oranges and apples.
    for (let row = 0; row < 3; row += 1) {
      for (let i = 0; i < 4 - row; i += 1) {
        circle(c, x + 36 + i * 26 + row * 13, top + 56 - row * 17, 13, '#f28c28');
        circle(c, x + 32 + i * 26 + row * 13, top + 52 - row * 17, 4, 'rgba(255,255,255,0.45)');
      }
    }
    for (let i = 0; i < 4; i += 1) circle(c, x + 122 + (i % 2) * 24, top + 56 - Math.floor(i / 2) * 20, 12, '#c93b3b');
    label(c, 'FRUIT', x + 84, top + 30, 19, '#fdf3dd');
  });
  stall(ctx, 414, '#f2b134', '#fdf3dd', (c, x, top) => {
    // Bread and jars stall.
    for (let i = 0; i < 3; i += 1) {
      ellipse(c, x + 38 + i * 42, top + 54, 20, 12, '#d99a4e');
      strokeLine(c, x + 28 + i * 42, top + 48, x + 48 + i * 42, top + 48, '#b57a36', 3);
    }
    for (let i = 0; i < 3; i += 1) {
      roundedRect(c, x + 116 + i * 18, top + 34, 14, 28, 3, ['#c93b3b', '#7fb069', '#f2b134'][i]);
    }
    label(c, 'BAKES', x + 70, top + 28, 19, '#fdf3dd');
  });

  // --- bunting between the stall posts ---
  ctx.beginPath();
  ctx.moveTo(14, 398);
  ctx.quadraticCurveTo(302, 438, 590, 394);
  ctx.strokeStyle = 'rgba(30,20,44,0.8)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  const flagColours = ['#e4572e', '#f2b134', '#1f8a8c', '#ff8fab', '#fdf3dd', '#e4572e', '#f2b134', '#1f8a8c', '#ff8fab', '#fdf3dd', '#e4572e', '#f2b134'];
  flagColours.forEach((colour, index) => {
    const t = (index + 0.5) / flagColours.length;
    const x = 14 + 576 * t;
    const y = 398 + 80 * t * (1 - t) - 4 * t;
    const changed = index === 3 && diffs.has('h-bunting');
    polygon(ctx, [[x - 13, y], [x + 13, y], [x, y + 24]], changed ? '#ffd60a' : colour);
  });

  // --- foreground crates, barrels and the cat ---
  crate(ctx, 34, 576, 116, 62, (c, x, y) => {
    fish(c, x + 36, y + 6, '#9fc6d8');
    fish(c, x + 78, y + 4, '#7fb2c9', -1);
    if (!diffs.has('h-fish')) fish(c, x + 58, y - 6, '#b7d6e2');
  });
  crate(ctx, 162, 596, 92, 46, (c, x, y) => {
    for (let i = 0; i < 4; i += 1) circle(c, x + 18 + i * 20, y + 4, 11, '#f28c28');
  });
  barrel(ctx, 300, 606, '#7d5638');
  barrel(ctx, 366, 614, '#6b4632');
  crate(ctx, 404, 588, 86, 54, (c, x, y) => {
    for (let i = 0; i < 3; i += 1) ellipse(c, x + 20 + i * 24, y + 2, 13, 9, '#d99a4e');
  });
  barrel(ctx, 528, 612, '#7d5638');
  const ginger = diffs.has('h-cat');
  cat(ctx, 520, 580, ginger ? '#e07b39' : '#2e2a38', ginger ? '#f6c79b' : '#4a4458');
  // Coiled rope and a bucket by the stalls.
  strokeCircle(ctx, 272, 644, 17, '#c9a86a', 6);
  strokeCircle(ctx, 272, 644, 9, '#b08d4f', 5);
  polygon(ctx, [[572, 620], [600, 620], [596, 650], [576, 650]], '#24506e');
}
