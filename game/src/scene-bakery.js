// Scene 5 — The Bakery Window.
// Warm shelves of loaves and jars, a glass case of croissants and cake,
// hanging lamps, a chalk menu and the cat asleep in the window.

import {
  circle, ellipse, fillRect, glow, label, polygon, roundedRect,
  seeded, strokeCircle, strokeLine, verticalGradient,
} from './painting-helpers.js';

function loaf(ctx, x, y, scale, crust) {
  ellipse(ctx, x, y, 30 * scale, 17 * scale, crust);
  for (let score = 0; score < 3; score += 1) {
    strokeLine(ctx, x - 16 * scale + score * 15 * scale, y - 9 * scale,
      x - 8 * scale + score * 15 * scale, y - 2 * scale, 'rgba(255,240,210,0.8)', 3.4 * scale);
  }
}

function croissant(ctx, x, y, scale) {
  ctx.beginPath();
  ctx.arc(x, y, 20 * scale, Math.PI * 0.08, Math.PI * 0.92);
  ctx.strokeStyle = '#d98e3a';
  ctx.lineWidth = 15 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 20 * scale, Math.PI * 0.3, Math.PI * 0.7);
  ctx.strokeStyle = '#b56f26';
  ctx.lineWidth = 4 * scale;
  ctx.stroke();
}

function hangingLamp(ctx, x, shade, glowColour) {
  strokeLine(ctx, x, 0, x, 58, '#4a3226', 4);
  glow(ctx, x, 96, 56, glowColour);
  polygon(ctx, [[x - 34, 92], [x + 34, 92], [x + 16, 56], [x - 16, 56]], shade);
  circle(ctx, x, 96, 11, '#ffe9bd');
}

export function paintBakery(ctx, diffs) {
  const W = 604;
  // --- warm plaster wall and tiled floor ---
  ctx.fillStyle = verticalGradient(ctx, 0, 656, [[0, '#f3ddba'], [0.62, '#eecfa4'], [1, '#e2b98a']]);
  ctx.fillRect(0, 0, W, 656);
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      if ((row + col) % 2 === 0) fillRect(ctx, col * 76, 560 + row * 24, 76, 24, 'rgba(160,90,50,0.20)');
    }
  }
  fillRect(ctx, 0, 552, W, 8, '#a9764f');

  // --- hanging lamps ---
  hangingLamp(ctx, 130, '#2e6f6a', 'rgba(255,214,140,0.55)');
  hangingLamp(ctx, 302, diffs.has('b-lamp') ? '#c95d7b' : '#2e6f6a',
    diffs.has('b-lamp') ? 'rgba(255,160,190,0.55)' : 'rgba(255,214,140,0.55)');
  hangingLamp(ctx, 474, '#2e6f6a', 'rgba(255,214,140,0.55)');

  // --- chalk menu board, left ---
  roundedRect(ctx, 44, 118, 148, 128, 8, '#33413c');
  ctx.strokeStyle = '#8a5f42';
  ctx.lineWidth = 8;
  ctx.strokeRect(44, 118, 148, 128);
  label(ctx, 'TODAY', 118, 140, 20, '#f6ead0');
  const menuLines = ['SOURDOUGH', 'RYE + SEED', 'BRIOCHE', 'DAY-OLD -50%'];
  menuLines.forEach((line, index) => {
    label(ctx, line, 104, 168 + index * 21, 15, 'rgba(246,234,208,0.92)', 'center', 600);
  });
  // Chalk stars beside the first lines; one vanishes.
  const star = (x, y) => {
    polygon(ctx, [
      [x, y - 9], [x + 3, y - 3], [x + 9, y - 3], [x + 4, y + 2],
      [x + 6, y + 8], [x, y + 4], [x - 6, y + 8], [x - 4, y + 2],
      [x - 9, y - 3], [x - 3, y - 3],
    ], '#ffd166');
  };
  if (!diffs.has('b-menu')) star(168, 168);
  star(168, 189);
  star(168, 210);

  // --- small wall clock, right ---
  circle(ctx, 516, 118, 36, '#8a5f42');
  circle(ctx, 516, 118, 30, '#fdf6e3');
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = (tick / 12) * Math.PI * 2;
    strokeLine(ctx, 516 + Math.sin(angle) * 23, 118 - Math.cos(angle) * 23,
      516 + Math.sin(angle) * 28, 118 - Math.cos(angle) * 28, '#5d4028', 2.4);
  }
  strokeLine(ctx, 516, 118, 516 + 12, 118 - 11, '#5d4028', 4.4);
  const minuteAngle = diffs.has('b-clock') ? 2.2 : 5.9;
  strokeLine(ctx, 516, 118, 516 + Math.sin(minuteAngle) * 24, 118 - Math.cos(minuteAngle) * 24, '#5d4028', 3);
  circle(ctx, 516, 118, 3.6, '#c0392b');

  // --- pretzel sign hanging centre-right ---
  strokeLine(ctx, 470, 150, 470, 176, '#4a3226', 4);
  circle(ctx, 470, 216, 40, '#fdf6e3');
  ctx.strokeStyle = '#8a5f42';
  ctx.lineWidth = 6;
  ctx.stroke();
  const pretzel = diffs.has('b-pretzel') ? '#7a4a8f' : '#b56f26';
  ctx.beginPath();
  ctx.arc(470, 210, 21, Math.PI * 0.15, Math.PI * 0.85, true);
  ctx.strokeStyle = pretzel;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.stroke();
  strokeLine(ctx, 456, 196, 484, 230, pretzel, 10);
  strokeLine(ctx, 484, 196, 456, 230, pretzel, 10);
  const salt = seeded(17);
  for (let i = 0; i < 8; i += 1) circle(ctx, 452 + salt() * 36, 196 + salt() * 36, 2, '#fff8ea');

  // --- bread shelves ---
  fillRect(ctx, 222, 316, 248, 13, '#8a5f42');
  fillRect(ctx, 222, 402, 248, 13, '#8a5f42');
  const loafXs = [258, 322, 386, 440];
  loafXs.forEach((x, index) => {
    if (index === 1 && diffs.has('b-loaves')) return; // one loaf sold
    loaf(ctx, x, 298, 0.95, index % 2 ? '#c97e35' : '#d99a4e');
  });
  loaf(ctx, 262, 384, 0.9, '#b56f26');
  loaf(ctx, 330, 384, 0.9, '#d99a4e');
  // Round boules on the lower shelf.
  for (const x of [398, 446]) {
    circle(ctx, x, 382, 21, '#c97e35');
    strokeLine(ctx, x - 13, 372, x + 13, 392, 'rgba(255,240,210,0.75)', 3.4);
    strokeLine(ctx, x + 13, 372, x - 13, 392, 'rgba(255,240,210,0.75)', 3.4);
  }
  // Candy jar on the top shelf.
  roundedRect(ctx, 378, 240, 48, 66, 9, 'rgba(220,238,242,0.45)');
  const candies = seeded(29);
  for (let i = 0; i < 16; i += 1) {
    circle(ctx, 388 + candies() * 28, 262 + candies() * 36, 6,
      diffs.has('b-jar') ? ['#3e7cb1', '#5b9bd5', '#2e6f6a'][i % 3] : ['#d94f3d', '#f28c28', '#ffd166'][i % 3]);
  }
  roundedRect(ctx, 374, 230, 56, 14, 5, '#8a5f42');
  // Flour sacks under the shelves.
  for (const x of [258, 330]) {
    polygon(ctx, [[x - 34, 470], [x + 34, 470], [x + 26, 418], [x - 26, 418]], '#e9dfc8');
    fillRect(ctx, x - 26, 418, 52, 10, '#d8c9a6');
    label(ctx, 'FLOUR', x, 448, 15, '#8a6a4e');
  }

  // --- potted plant, left ---
  leafyPlant(ctx, 84, 360, diffs.has('b-plant'));
  // --- window with the sleeping cat, right ---
  roundedRect(ctx, 478, 292, 104, 128, 10, '#bcd6e8');
  ctx.strokeStyle = '#8a5f42';
  ctx.lineWidth = 8;
  ctx.strokeRect(478, 292, 104, 128);
  strokeLine(ctx, 530, 292, 530, 420, '#8a5f42', 6);
  ellipse(ctx, 512, 330, 26, 10, 'rgba(255,255,255,0.9)');
  ellipse(ctx, 556, 356, 20, 8, 'rgba(255,255,255,0.85)');
  fillRect(ctx, 470, 420, 120, 12, '#8a5f42');
  ellipse(ctx, 530, 408, 34, 16, '#e8e2d6');
  circle(ctx, 560, 396, 15, '#e8e2d6');
  polygon(ctx, [[549, 386], [553, 374], [559, 385]], '#e8e2d6');
  polygon(ctx, [[564, 384], [571, 374], [573, 387]], '#e8e2d6');
  ellipse(ctx, 530, 402, 18, 9, '#cbbfa8');
  strokeLine(ctx, 554, 397, 562, 397, '#8a7a66', 2.4); // closed eye
  if (!diffs.has('b-cat')) {
    polygon(ctx, [[540, 404], [528, 396], [528, 412]], '#d94f3d'); // bow
    polygon(ctx, [[540, 404], [552, 396], [552, 412]], '#d94f3d');
    circle(ctx, 540, 404, 4, '#a93226');
  }
  ctx.beginPath();
  ctx.moveTo(498, 412);
  ctx.quadraticCurveTo(484, 424, 496, 434);
  ctx.strokeStyle = '#e8e2d6';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.stroke();

  // --- glass display case along the front ---
  fillRect(ctx, 30, 520, 544, 16, '#8a5f42');
  fillRect(ctx, 30, 536, 544, 104, '#6e4a2f');
  for (let panel = 0; panel < 4; panel += 1) {
    roundedRect(ctx, 48 + panel * 136, 552, 116, 72, 6, '#7d5638');
  }
  roundedRect(ctx, 38, 428, 528, 94, 10, 'rgba(205,232,240,0.28)');
  fillRect(ctx, 38, 500, 528, 8, 'rgba(255,255,255,0.35)');
  strokeLine(ctx, 70, 516, 150, 436, 'rgba(255,255,255,0.4)', 9);
  strokeLine(ctx, 470, 516, 530, 446, 'rgba(255,255,255,0.3)', 7);
  // Croissants on a tray, left of the case.
  ellipse(ctx, 168, 498, 92, 15, '#e9dfc8');
  croissant(ctx, 116, 478, 1.0);
  croissant(ctx, 168, 484, 1.1);
  if (!diffs.has('b-croissant')) croissant(ctx, 220, 478, 1.0);
  // Layer cake on a stand, centre.
  strokeLine(ctx, 330, 496, 330, 516, '#8a5f42', 7);
  ellipse(ctx, 330, 518, 52, 9, '#e9dfc8');
  roundedRect(ctx, 284, 462, 92, 36, 7, '#f6c9d4');
  roundedRect(ctx, 292, 434, 76, 32, 7, '#fdf0f3');
  for (let drip = 0; drip < 6; drip += 1) {
    ellipse(ctx, 300 + drip * 13, 466, 7, 10, '#e87a9c');
  }
  if (!diffs.has('b-cake')) {
    circle(ctx, 330, 424, 11, '#c0392b');
    circle(ctx, 326, 420, 3.5, 'rgba(255,255,255,0.7)');
    ctx.beginPath();
    ctx.moveTo(330, 414);
    ctx.quadraticCurveTo(338, 404, 346, 404);
    ctx.strokeStyle = '#3e7a3a';
    ctx.lineWidth = 3.4;
    ctx.stroke();
  }
  // Muffins on a tray, right of the case.
  ellipse(ctx, 472, 500, 84, 14, '#e9dfc8');
  const muffinXs = [424, 472, 520];
  muffinXs.forEach((x, index) => {
    polygon(ctx, [[x - 19, 498], [x + 19, 498], [x + 14, 466], [x - 14, 466]], '#d8c9a6');
    ellipse(ctx, x, 464, 21, 13, '#c97e35');
    const topping = index === 1 && diffs.has('b-muffin') ? '#5b9bd5' : '#4a2e20';
    for (let chip = 0; chip < 5; chip += 1) {
      circle(ctx, x - 12 + chip * 6, 458 + (chip % 2) * 7, 3.4, topping);
    }
  });

  // --- cups and a teapot on the counter front ---
  const cupColour = diffs.has('b-cup') ? '#2e6fa3' : '#d94f3d';
  for (const [x, colour] of [[212, '#2e6f6a'], [250, cupColour], [288, '#f2b134']]) {
    polygon(ctx, [[x - 16, 566], [x + 16, 566], [x + 12, 592], [x - 12, 592]], colour);
    ellipse(ctx, x, 568, 15, 4.5, '#7a4a2b');
    ctx.beginPath();
    ctx.arc(x + 19, 580, 8, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = colour;
    ctx.lineWidth = 4.4;
    ctx.stroke();
  }
  ellipse(ctx, 392, 582, 30, 22, '#31577d');
  polygon(ctx, [[364, 576], [342, 564], [360, 590]], '#31577d');
  ctx.beginPath();
  ctx.arc(424, 580, 14, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = '#31577d';
  ctx.lineWidth = 6;
  ctx.stroke();
  circle(ctx, 392, 558, 7, '#274a6b');
  // Price cards along the case.
  for (const x of [120, 330, 472]) {
    roundedRect(ctx, x - 26, 524, 52, 20, 4, '#fdf6e3');
    label(ctx, x === 330 ? 'CAKE' : x === 120 ? '2.50' : '3.00', x, 535, 13, '#8a5f42');
  }
}

function leafyPlant(ctx, x, y, pinkFlowers) {
  const rand = seeded(43);
  for (let i = 0; i < 11; i += 1) {
    const angle = -Math.PI / 2 + (rand() - 0.5) * 1.9;
    const length = 44 + rand() * 34;
    const tipX = x + Math.cos(angle) * length;
    const tipY = y - 26 + Math.sin(angle) * length;
    strokeLine(ctx, x, y - 20, tipX, tipY, '#3e7a3a', 4);
    ellipse(ctx, tipX, tipY, 15, 8, i % 2 ? '#4c8a44' : '#5da653', angle);
  }
  const flowerColour = pinkFlowers ? '#ff8fab' : '#f6b81e';
  for (const [fx, fy] of [[x - 30, y - 66], [x + 6, y - 88], [x + 34, y - 58], [x - 4, y - 48]]) {
    for (let petal = 0; petal < 5; petal += 1) {
      const angle = (petal / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(angle) * 7, fy + Math.sin(angle) * 7, 5.5, flowerColour);
    }
    circle(ctx, fx, fy, 4, '#fdf6e3');
  }
  polygon(ctx, [[x - 30, y], [x + 30, y], [x + 23, y + 46], [x - 23, y + 46]], '#c96f4a');
  roundedRect(ctx, x - 34, y - 10, 68, 14, 4, '#b85c38');
}
