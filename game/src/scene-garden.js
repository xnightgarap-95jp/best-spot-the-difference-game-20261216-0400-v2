// Scene 3 — Rooftop Garden.
// Dawn over the city: skyline and water tower behind, string lights and a
// washing line overhead, trellis tomatoes, sunflowers, a beehive and a row
// of pots along the parapet.

import {
  circle, ellipse, fillRect, glow, polygon, roundedRect,
  seeded, strokeLine, verticalGradient,
} from './painting-helpers.js';

function leafCluster(ctx, x, y, scale, tones) {
  const rand = seeded(Math.round(x * 3 + y));
  for (let i = 0; i < 9; i += 1) {
    const angle = rand() * Math.PI * 2;
    const dist = rand() * 26 * scale;
    ellipse(ctx, x + Math.cos(angle) * dist, y + Math.sin(angle) * dist * 0.7,
      15 * scale, 9 * scale, tones[i % tones.length], angle);
  }
}

function sunflower(ctx, x, y, scale, heartColour) {
  strokeLine(ctx, x, y + 120 * scale, x, y + 10 * scale, '#3e7a3a', 7 * scale);
  ellipse(ctx, x - 22 * scale, y + 66 * scale, 24 * scale, 11 * scale, '#4c8a44', -0.6);
  ellipse(ctx, x + 22 * scale, y + 88 * scale, 24 * scale, 11 * scale, '#3e7a3a', 0.6);
  for (let petal = 0; petal < 12; petal += 1) {
    const angle = (petal / 12) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(angle) * 30 * scale, y + Math.sin(angle) * 30 * scale,
      17 * scale, 8 * scale, petal % 2 ? '#f6b81e' : '#ffc93c', angle);
  }
  circle(ctx, x, y, 21 * scale, heartColour);
  const seeds = seeded(Math.round(x + y));
  for (let i = 0; i < 14; i += 1) {
    circle(ctx, x + (seeds() - 0.5) * 30 * scale, y + (seeds() - 0.5) * 30 * scale, 2.2 * scale, 'rgba(0,0,0,0.25)');
  }
}

function pot(ctx, x, y, scale, colour, plantTones, flowers) {
  leafCluster(ctx, x, y - 34 * scale, scale, plantTones);
  if (flowers) {
    const rand = seeded(Math.round(x * 7));
    for (let i = 0; i < 6; i += 1) {
      circle(ctx, x + (rand() - 0.5) * 62 * scale, y - 30 * scale + (rand() - 0.5) * 34 * scale,
        6.5 * scale, flowers[i % flowers.length]);
    }
  }
  polygon(ctx, [
    [x - 34 * scale, y], [x + 34 * scale, y], [x + 26 * scale, y + 52 * scale], [x - 26 * scale, y + 52 * scale],
  ], colour);
  roundedRect(ctx, x - 38 * scale, y - 12 * scale, 76 * scale, 16 * scale, 4, colour);
  fillRect(ctx, x - 38 * scale, y - 12 * scale, 76 * scale, 5 * scale, 'rgba(255,255,255,0.22)');
}

function bee(ctx, x, y) {
  ellipse(ctx, x, y, 13, 9, '#f6b81e', -0.3);
  strokeLine(ctx, x - 3, y - 8, x - 5, y + 8, '#2c211c', 4);
  strokeLine(ctx, x + 4, y - 8, x + 2, y + 8, '#2c211c', 4);
  ellipse(ctx, x - 2, y - 13, 10, 6, 'rgba(230,244,255,0.85)', -0.5);
  ellipse(ctx, x + 7, y - 12, 9, 5, 'rgba(230,244,255,0.7)', 0.4);
}

export function paintGarden(ctx, diffs) {
  const W = 604;
  // --- dawn sky ---
  ctx.fillStyle = verticalGradient(ctx, 0, 380, [
    [0, '#7fb2d9'], [0.55, '#c9d9e8'], [0.85, '#f6cf9f'], [1, '#f9dfae'],
  ]);
  ctx.fillRect(0, 0, W, 390);
  glow(ctx, 512, 96, 90, 'rgba(255,226,150,0.75)');
  circle(ctx, 512, 96, 34, '#fff3cf');
  for (const [cx, cy, s] of [[120, 70, 1], [300, 48, 0.8], [430, 150, 0.7]]) {
    ellipse(ctx, cx, cy, 48 * s, 14 * s, 'rgba(255,255,255,0.9)');
    ellipse(ctx, cx + 28 * s, cy - 9 * s, 30 * s, 12 * s, 'rgba(255,255,255,0.9)');
  }

  // --- skyline ---
  const buildings = [
    [0, 210, 64, 180], [58, 250, 52, 140], [150, 196, 58, 194], [206, 262, 70, 128],
    [330, 222, 56, 168], [384, 268, 62, 122], [520, 238, 84, 152],
  ];
  buildings.forEach(([x, y, w, h], index) => {
    fillRect(ctx, x, y, w, h, index % 2 ? '#8fa3b8' : '#7d94ac');
    const rand = seeded(100 + index * 13);
    for (let row = 0; row < Math.floor(h / 30); row += 1) {
      for (let col = 0; col < Math.floor(w / 20); col += 1) {
        fillRect(ctx, x + 8 + col * 20, y + 12 + row * 30, 10, 14,
          rand() > 0.55 ? '#f6d98a' : 'rgba(240,248,255,0.65)');
      }
    }
  });
  // Water tower on the left roof.
  strokeLine(ctx, 66, 262, 78, 196, '#5d4a38', 7);
  strokeLine(ctx, 122, 262, 110, 196, '#5d4a38', 7);
  strokeLine(ctx, 70, 232, 118, 232, '#5d4a38', 5);
  polygon(ctx, [[58, 196], [130, 196], [120, 138], [68, 138]], '#9a6b45');
  polygon(ctx, [[52, 140], [136, 140], [94, 104]], '#6e4a2f');
  roundedRect(ctx, 84, 152, 20, 26, 4, diffs.has('g-tower') ? '#3d4a58' : '#ffd166');
  strokeLine(ctx, 58, 172, 130, 172, 'rgba(0,0,0,0.25)', 4);

  // --- rooftop floor and parapet ---
  ctx.fillStyle = verticalGradient(ctx, 392, 656, [[0, '#b08968'], [1, '#8a6a4e']]);
  ctx.fillRect(0, 392, W, 264);
  for (let row = 0; row < 6; row += 1) {
    strokeLine(ctx, 0, 428 + row * 42, W, 428 + row * 42, 'rgba(0,0,0,0.16)', 3);
    for (let col = 0; col < 5; col += 1) {
      strokeLine(ctx, col * 130 + (row % 2) * 60, 392 + row * 42, col * 130 + (row % 2) * 60, 434 + row * 42, 'rgba(0,0,0,0.13)', 3);
    }
  }
  fillRect(ctx, 0, 384, W, 14, '#7d94ac');

  // --- string lights overhead ---
  ctx.beginPath();
  ctx.moveTo(-6, 60);
  ctx.quadraticCurveTo(302, 168, 610, 54);
  ctx.strokeStyle = 'rgba(60,50,40,0.8)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  for (let bulb = 0; bulb < 9; bulb += 1) {
    const t = (bulb + 0.5) / 9;
    const x = -6 + 616 * t;
    const y = 60 + 216 * t * (1 - t) - 6 * t + 14;
    const violet = bulb === 2 && diffs.has('g-light');
    glow(ctx, x, y, 24, violet ? 'rgba(167,139,250,0.65)' : 'rgba(255,214,130,0.6)');
    circle(ctx, x, y, 8, violet ? '#a78bfa' : '#ffd98a');
    fillRect(ctx, x - 3, y - 13, 6, 6, '#4a3a2c');
  }

  // --- washing line with shirts ---
  strokeLine(ctx, 236, 150, 470, 132, 'rgba(60,50,40,0.75)', 2.6);
  const shirts = [
    { x: 268, colour: '#fdfdf8', stripe: null },
    { x: 330, colour: '#fdfdf8', stripe: diffs.has('g-shirt') ? '#d94f3d' : null },
    { x: 394, colour: '#7fb2d9', stripe: null },
    { x: 448, colour: '#f6cf9f', stripe: null },
  ];
  shirts.forEach(({ x, colour, stripe }) => {
    const y = 150 - (x - 236) * 0.077;
    polygon(ctx, [
      [x - 20, y + 4], [x - 34, y + 22], [x - 22, y + 34], [x - 20, y + 26],
      [x - 20, y + 66], [x + 20, y + 66], [x + 20, y + 26], [x + 22, y + 34],
      [x + 34, y + 22], [x + 20, y + 4],
    ], colour);
    if (stripe) {
      for (let band = 0; band < 3; band += 1) fillRect(ctx, x - 20, y + 22 + band * 16, 40, 8, stripe);
    }
    fillRect(ctx, x - 14, y - 4, 5, 10, '#d9a441');
    fillRect(ctx, x + 9, y - 4, 5, 10, '#d9a441');
  });

  // --- birdhouse on a pole, right ---
  strokeLine(ctx, 498, 398, 498, 292, '#6e4a2f', 9);
  fillRect(ctx, 466, 226, 64, 70, '#c96f4a');
  polygon(ctx, [[458, 228], [538, 228], [498, 192]], '#7a3b2e');
  circle(ctx, 498, 252, 13, '#3a2418');
  strokeLine(ctx, 486, 274, 510, 274, '#6e4a2f', 6);
  if (!diffs.has('g-bird')) {
    ellipse(ctx, 498, 262, 11, 13, '#3e7cb1');
    circle(ctx, 498, 248, 9, '#5b9bd5');
    polygon(ctx, [[506, 248], [517, 251], [506, 255]], '#f2b134');
    ellipse(ctx, 498, 264, 7, 9, '#f6e3c2');
    circle(ctx, 501, 246, 2, '#14202b');
  }

  // --- tomato trellis, left ---
  for (let post = 0; post < 4; post += 1) {
    strokeLine(ctx, 40 + post * 36, 520, 40 + post * 36, 300, '#8a6a4e', 6);
  }
  for (let rail = 0; rail < 5; rail += 1) {
    strokeLine(ctx, 30, 316 + rail * 48, 158, 316 + rail * 48, '#9a7a56', 4);
  }
  leafCluster(ctx, 62, 348, 1.15, ['#3e7a3a', '#4c8a44', '#5da653']);
  leafCluster(ctx, 122, 392, 1.2, ['#4c8a44', '#3e7a3a', '#6cb85e']);
  leafCluster(ctx, 70, 452, 1.1, ['#5da653', '#3e7a3a', '#4c8a44']);
  leafCluster(ctx, 128, 486, 1.0, ['#3e7a3a', '#6cb85e', '#4c8a44']);
  const tomatoes = [[52, 330], [96, 362], [140, 338], [66, 420], [118, 446], [88, 492], [142, 478]];
  tomatoes.forEach(([x, y], index) => {
    const green = index === 1 && diffs.has('g-tomato');
    circle(ctx, x, y, 13, green ? '#8fbf5a' : '#d94f3d');
    circle(ctx, x - 4, y - 5, 4, 'rgba(255,255,255,0.5)');
    polygon(ctx, [[x - 7, y - 11], [x + 7, y - 11], [x, y - 4]], '#3e7a3a');
  });

  // --- sunflowers, right ---
  sunflower(ctx, 546, 416, 1.0, diffs.has('g-sunflower') ? '#f6b81e' : '#6e4a1c');
  sunflower(ctx, 486, 452, 0.78, '#6e4a1c');
  sunflower(ctx, 578, 486, 0.66, '#7a5526');

  // --- bench and beehive, centre-right ---
  fillRect(ctx, 238, 470, 150, 12, '#7a5133');
  fillRect(ctx, 238, 442, 150, 10, '#8a5f42');
  fillRect(ctx, 248, 482, 12, 44, '#5d3d26');
  fillRect(ctx, 366, 482, 12, 44, '#5d3d26');
  fillRect(ctx, 248, 442, 10, 40, '#5d3d26');
  fillRect(ctx, 368, 442, 10, 40, '#5d3d26');
  fillRect(ctx, 238, 456, 150, 8, '#7a5133');
  // Butterfly over the bench flowers.
  const wings = diffs.has('g-butterfly') ? '#f28c28' : '#7b6fd6';
  ellipse(ctx, 356, 462, 15, 10, wings, -0.7);
  ellipse(ctx, 380, 462, 15, 10, wings, 0.7);
  ellipse(ctx, 358, 476, 11, 8, wings, 0.6);
  ellipse(ctx, 378, 476, 11, 8, wings, -0.6);
  ellipse(ctx, 368, 468, 4, 13, '#2c211c');
  // Beehive.
  for (let tier = 0; tier < 4; tier += 1) {
    roundedRect(ctx, 404 + tier * 4, 486 + tier * 22, 76 - tier * 8, 24, 8, tier % 2 ? '#e8b84b' : '#f2c95c');
  }
  polygon(ctx, [[400, 488], [484, 488], [442, 458]], '#b8862e');
  roundedRect(ctx, 430, 548, 24, 12, 5, '#6e4a1c');
  bee(ctx, 398, 500);
  if (!diffs.has('g-bee')) bee(ctx, 432, 522);
  bee(ctx, 492, 530);

  // --- row of pots along the front ---
  pot(ctx, 66, 578, 0.95, '#c96f4a', ['#3e7a3a', '#5da653'], ['#ff8fab', '#ffd166']);
  pot(ctx, 158, 590, 0.85, '#b85c38', ['#4c8a44', '#6cb85e'], ['#f28c28', '#ff8fab']);
  pot(ctx, 252, 582, 1.0, diffs.has('g-pot') ? '#2e6fa3' : '#c96f4a', ['#3e7a3a', '#4c8a44'], ['#d94f3d', '#ffd166']);
  pot(ctx, 348, 592, 0.85, '#a9764f', ['#5da653', '#3e7a3a'], ['#a78bfa', '#ff8fab']);
  pot(ctx, 442, 584, 0.95, '#b85c38', ['#4c8a44', '#5da653'], ['#ffd166', '#f28c28']);
  pot(ctx, 540, 594, 0.8, '#c96f4a', ['#3e7a3a', '#6cb85e'], ['#ff8fab', '#d94f3d']);

  // --- watering can, front left ---
  const canColour = diffs.has('g-can') ? '#f2b134' : '#2e7a5a';
  ellipse(ctx, 118, 622, 34, 26, canColour);
  polygon(ctx, [[88, 612], [52, 588], [46, 600], [84, 630]], canColour);
  ellipse(ctx, 48, 594, 11, 8, canColour, -0.7);
  ctx.beginPath();
  ctx.arc(128, 600, 24, Math.PI * 0.95, Math.PI * 2.05);
  ctx.strokeStyle = canColour;
  ctx.lineWidth = 8;
  ctx.stroke();
  fillRect(ctx, 104, 592, 28, 10, canColour);
  ellipse(ctx, 106, 614, 12, 8, 'rgba(255,255,255,0.35)', -0.5);
}
