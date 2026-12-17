// Scene 4 — The Night Platform.
// A lamplit station: canopy and clock overhead, a waiting train with lit
// windows, and a platform of luggage, pigeons and one bench cat.

import {
  circle, ellipse, fillRect, glow, label, polygon, roundedRect,
  seeded, strokeCircle, strokeLine, verticalGradient,
} from './painting-helpers.js';

function lampPost(ctx, x, lit) {
  strokeLine(ctx, x, 470, x, 292, '#232c3d', 9);
  ellipse(ctx, x, 474, 22, 7, '#232c3d');
  strokeLine(ctx, x, 292, x, 272, '#232c3d', 6);
  if (lit) glow(ctx, x, 258, 62, 'rgba(255,214,140,0.65)');
  circle(ctx, x, 258, 17, lit ? '#ffe6ae' : '#3d465c');
  polygon(ctx, [[x - 24, 248], [x + 24, 248], [x, 228]], '#232c3d');
}

function suitcase(ctx, x, y, w, h, colour, strap) {
  roundedRect(ctx, x, y, w, h, 9, colour);
  fillRect(ctx, x + w * 0.22, y, 9, h, strap);
  fillRect(ctx, x + w * 0.68, y, 9, h, strap);
  roundedRect(ctx, x + w / 2 - 17, y - 13, 34, 15, 7, strap);
  circle(ctx, x + 12, y + 14, 6, 'rgba(255,240,200,0.85)');
  circle(ctx, x + w - 14, y + h - 14, 6, 'rgba(255,240,200,0.7)');
}

function pigeon(ctx, x, y, flip) {
  ellipse(ctx, x, y, 20, 13, '#8d99ae', -0.15 * flip);
  circle(ctx, x + 17 * flip, y - 11, 9, '#6e7f99');
  polygon(ctx, [[x + 25 * flip, y - 11], [x + 34 * flip, y - 8], [x + 25 * flip, y - 6]], '#e8a13a');
  ellipse(ctx, x - 2, y - 3, 13, 8, '#a7b4c6', -0.3 * flip);
  polygon(ctx, [[x - 18 * flip, y + 2], [x - 34 * flip, y + 10], [x - 16 * flip, y + 12]], '#5d6d85');
  circle(ctx, x + 19 * flip, y - 13, 2, '#10161f');
  strokeLine(ctx, x - 4, y + 12, x - 4, y + 19, '#d97b4f', 3);
  strokeLine(ctx, x + 6, y + 12, x + 6, y + 19, '#d97b4f', 3);
}

export function paintPlatform(ctx, diffs) {
  const W = 604;
  // --- night beyond the canopy ---
  ctx.fillStyle = verticalGradient(ctx, 0, 656, [[0, '#141d33'], [0.5, '#1d2947'], [1, '#232c3d']]);
  ctx.fillRect(0, 0, W, 656);
  const stars = seeded(55);
  for (let i = 0; i < 40; i += 1) circle(ctx, stars() * W, stars() * 190, 1.7, 'rgba(223,233,255,0.8)');
  glow(ctx, 74, 62, 52, 'rgba(230,238,255,0.45)');
  circle(ctx, 74, 62, 24, '#eef2f8');
  circle(ctx, 86, 54, 20, '#141d33');

  // --- canopy roof ---
  polygon(ctx, [[0, 150], [604, 118], [604, 58], [0, 84]], '#2e3a55');
  for (let beam = 0; beam < 7; beam += 1) {
    strokeLine(ctx, beam * 96, 148 - beam * 5, beam * 96 + 40, 76 - beam * 4, 'rgba(0,0,0,0.3)', 9);
  }
  fillRect(ctx, 0, 146, W, 12, '#f2b134');
  for (let scallop = 0; scallop < 16; scallop += 1) {
    circle(ctx, 19 + scallop * 38, 158, 15, '#2e3a55');
  }
  // Hanging station clock.
  strokeLine(ctx, 302, 132, 302, 84, '#10161f', 7);
  circle(ctx, 302, 118, 47, '#10161f');
  circle(ctx, 302, 118, 40, '#f6ead0');
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = (tick / 12) * Math.PI * 2;
    strokeLine(ctx, 302 + Math.sin(angle) * 31, 118 - Math.cos(angle) * 31,
      302 + Math.sin(angle) * 37, 118 - Math.cos(angle) * 37, '#232c3d', tick % 3 === 0 ? 3.6 : 2);
  }
  strokeLine(ctx, 302, 118, 302 + 17, 118 - 15, '#232c3d', 5.5);
  const minuteAngle = diffs.has('t-clock') ? 3.7 : 5.5;
  strokeLine(ctx, 302, 118, 302 + Math.sin(minuteAngle) * 32, 118 - Math.cos(minuteAngle) * 32, '#232c3d', 3.6);
  circle(ctx, 302, 118, 4.5, '#c0392b');

  // --- platform sign, left ---
  strokeLine(ctx, 118, 300, 118, 246, '#10161f', 8);
  roundedRect(ctx, 42, 186, 152, 58, 10, '#f6ead0');
  roundedRect(ctx, 42, 186, 152, 58, 10, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#232c3d';
  ctx.lineWidth = 5;
  ctx.strokeRect(46, 190, 144, 50);
  label(ctx, 'PLATFORM', 96, 215, 19, '#232c3d');
  circle(ctx, 168, 215, 21, '#c0392b');
  label(ctx, diffs.has('t-sign') ? '3' : '2', 168, 216, 30, '#ffffff');

  // --- signal gantry, right ---
  strokeLine(ctx, 562, 300, 562, 150, '#10161f', 9);
  roundedRect(ctx, 544, 150, 36, 78, 9, '#10161f');
  const signalGreen = diffs.has('t-signal');
  if (!signalGreen) glow(ctx, 562, 172, 30, 'rgba(255,90,80,0.65)');
  circle(ctx, 562, 172, 12, signalGreen ? '#4a2028' : '#ff5a50');
  if (signalGreen) glow(ctx, 562, 206, 30, 'rgba(90,255,150,0.6)');
  circle(ctx, 562, 206, 12, signalGreen ? '#3ddc84' : '#1e3a2c');

  // --- the waiting train ---
  roundedRect(ctx, 196, 252, 408, 196, 26, '#31577d');
  fillRect(ctx, 196, 252, 408, 34, '#274a6b');
  fillRect(ctx, 196, 404, 408, 16, '#f2b134');
  fillRect(ctx, 196, 428, 408, 20, '#1d2f47');
  // Roof vents and pantograph.
  for (let vent = 0; vent < 4; vent += 1) roundedRect(ctx, 240 + vent * 92, 238, 48, 16, 6, '#274a6b');
  strokeLine(ctx, 470, 238, 500, 206, '#10161f', 5);
  strokeLine(ctx, 530, 238, 500, 206, '#10161f', 5);
  strokeLine(ctx, 468, 204, 532, 204, '#10161f', 6);
  // Lit windows, one with a passenger reading.
  const windowXs = [224, 292, 396, 464, 532];
  windowXs.forEach((x, index) => {
    roundedRect(ctx, x, 300, 56, 64, 10, '#ffd98a');
    roundedRect(ctx, x, 300, 56, 64, 10, 'rgba(255,255,255,0)');
    ctx.strokeStyle = '#1d2f47';
    ctx.lineWidth = 5;
    ctx.strokeRect(x + 2, 302, 52, 60);
    if (index === 2 && !diffs.has('t-passenger')) {
      circle(ctx, x + 28, 330, 13, '#5d3a2e'); // head
      ellipse(ctx, x + 28, 362, 19, 14, '#7a2e35'); // shoulders
      polygon(ctx, [[x + 8, 348], [x + 28, 342], [x + 28, 360], [x + 8, 364]], '#f6ead0'); // book
      polygon(ctx, [[x + 48, 348], [x + 28, 342], [x + 28, 360], [x + 48, 364]], '#e9dfc8');
    } else if (index === 0) {
      // Hanging strap silhouettes.
      strokeLine(ctx, x + 16, 302, x + 16, 326, 'rgba(60,45,30,0.7)', 4);
      strokeCircle(ctx, x + 16, 334, 8, 'rgba(60,45,30,0.7)', 4);
      strokeLine(ctx, x + 40, 302, x + 40, 326, 'rgba(60,45,30,0.7)', 4);
      strokeCircle(ctx, x + 40, 334, 8, 'rgba(60,45,30,0.7)', 4);
    } else if (index === 4) {
      ellipse(ctx, x + 28, 348, 16, 12, 'rgba(93,58,46,0.55)');
      circle(ctx, x + 28, 328, 11, 'rgba(93,58,46,0.55)');
    }
  });
  // Sliding door between the windows.
  const doorOpen = diffs.has('t-door');
  roundedRect(ctx, 356, 292, 34, 128, 6, doorOpen ? '#10161f' : '#3d6a96');
  if (doorOpen) {
    fillRect(ctx, 388, 292, 10, 128, '#3d6a96');
    glow(ctx, 373, 356, 34, 'rgba(255,217,138,0.5)');
  } else {
    roundedRect(ctx, 362, 304, 22, 48, 6, '#ffd98a');
    strokeLine(ctx, 373, 292, 373, 420, '#1d2f47', 4);
  }
  label(ctx, 'NIGHT LINE', 452, 388, 19, '#dfe9f5');
  // Wheels and track.
  for (const x of [252, 330, 470, 548]) {
    circle(ctx, x, 458, 19, '#10161f');
    circle(ctx, x, 458, 8, '#5d6d85');
  }
  fillRect(ctx, 180, 474, 424, 7, '#8d99ae');
  for (let sleeper = 0; sleeper < 9; sleeper += 1) fillRect(ctx, 196 + sleeper * 48, 481, 30, 8, '#3a2e28');

  // --- poster pillar, far left ---
  fillRect(ctx, 18, 300, 92, 196, '#3d4a63');
  fillRect(ctx, 18, 300, 92, 14, '#f2b134');
  roundedRect(ctx, 30, 330, 68, 92, 6, '#f6ead0');
  if (diffs.has('t-poster')) {
    circle(ctx, 64, 362, 17, '#31577d');
    circle(ctx, 73, 356, 14, '#f6ead0');
  } else {
    circle(ctx, 64, 362, 17, '#f28c28');
    for (let ray = 0; ray < 8; ray += 1) {
      const angle = (ray / 8) * Math.PI * 2;
      strokeLine(ctx, 64 + Math.cos(angle) * 21, 362 + Math.sin(angle) * 21,
        64 + Math.cos(angle) * 27, 362 + Math.sin(angle) * 27, '#f28c28', 3.4);
    }
  }
  polygon(ctx, [[34, 422], [58, 392], [76, 410], [88, 396], [94, 422]], '#2e6f6a');
  label(ctx, 'SEASIDE', 64, 438, 15, '#232c3d');
  label(ctx, 'BY TRAIN', 64, 456, 13, '#5d6d85');

  // --- platform surface ---
  ctx.fillStyle = verticalGradient(ctx, 490, 656, [[0, '#46536e'], [1, '#333f57']]);
  ctx.fillRect(0, 490, W, 166);
  fillRect(ctx, 0, 490, W, 10, '#f6ead0');
  for (let dash = 0; dash < 12; dash += 1) fillRect(ctx, 12 + dash * 50, 512, 30, 7, '#f2b134');
  const paving = seeded(71);
  for (let i = 0; i < 30; i += 1) {
    const x = paving() * W;
    const y = 536 + paving() * 108;
    strokeLine(ctx, x, y, x + 34 + paving() * 40, y, 'rgba(0,0,0,0.18)', 2.4);
  }

  // --- lamps ---
  lampPost(ctx, 150, true);
  lampPost(ctx, 538, !diffs.has('t-lamp'));

  // --- bench with the cat ---
  fillRect(ctx, 168, 528, 150, 12, '#7a5133');
  fillRect(ctx, 168, 500, 150, 10, '#8a5f42');
  fillRect(ctx, 168, 514, 150, 8, '#8a5f42');
  fillRect(ctx, 178, 540, 12, 40, '#232c3d');
  fillRect(ctx, 296, 540, 12, 40, '#232c3d');
  ellipse(ctx, 232, 520, 30, 15, '#3a3f4a');
  circle(ctx, 260, 508, 14, '#3a3f4a');
  polygon(ctx, [[250, 498], [254, 486], [260, 497]], '#3a3f4a');
  polygon(ctx, [[264, 497], [271, 486], [273, 499]], '#3a3f4a');
  if (!diffs.has('t-cat')) {
    // The cat's red scarf.
    ctx.beginPath();
    ctx.arc(254, 516, 13, 0.15 * Math.PI, 0.95 * Math.PI);
    ctx.strokeStyle = '#c0392b';
    ctx.lineWidth = 8;
    ctx.stroke();
    fillRect(ctx, 242, 522, 9, 20, '#c0392b');
  }
  circle(ctx, 265, 507, 2.2, '#ffd98a');
  ctx.beginPath();
  ctx.moveTo(204, 524);
  ctx.quadraticCurveTo(186, 536, 196, 552);
  ctx.strokeStyle = '#3a3f4a';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();

  // --- luggage stack and umbrella ---
  suitcase(ctx, 84, 548, 112, 76, diffs.has('t-suitcase') ? '#1f8a8c' : '#8a5a33', '#5d3a22');
  suitcase(ctx, 104, 496, 84, 56, '#7a2e35', '#4a1f24');
  roundedRect(ctx, 214, 586, 66, 44, 10, '#2e6f6a');
  strokeLine(ctx, 214, 608, 280, 608, '#1d4a46', 5);
  // Umbrella leaning on the bench end.
  const umbrella = diffs.has('t-umbrella') ? '#7b4fa6' : '#c0392b';
  polygon(ctx, [[452, 624], [472, 520], [492, 624], [482, 610], [472, 624], [462, 610]], umbrella);
  strokeLine(ctx, 472, 520, 472, 500, '#10161f', 5);
  ctx.beginPath();
  ctx.arc(480, 628, 10, 0, Math.PI);
  ctx.strokeStyle = '#10161f';
  ctx.lineWidth = 5;
  ctx.stroke();
  // Trolley with a trunk, right.
  roundedRect(ctx, 502, 548, 88, 58, 8, '#5d4028');
  fillRect(ctx, 502, 570, 88, 8, '#c9a86a');
  strokeLine(ctx, 512, 606, 512, 632, '#10161f', 6);
  strokeLine(ctx, 580, 606, 580, 632, '#10161f', 6);
  circle(ctx, 512, 638, 10, '#10161f');
  circle(ctx, 580, 638, 10, '#10161f');

  // --- pigeons pecking at crumbs ---
  pigeon(ctx, 352, 612, 1);
  if (!diffs.has('t-pigeon')) pigeon(ctx, 308, 596, -1);
  pigeon(ctx, 402, 630, 1);
  const crumbs = seeded(83);
  for (let i = 0; i < 12; i += 1) circle(ctx, 300 + crumbs() * 130, 622 + crumbs() * 22, 2.4, '#e8cf9e');
}
