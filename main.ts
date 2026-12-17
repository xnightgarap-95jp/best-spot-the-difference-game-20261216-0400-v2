// Second Look — a spot-the-difference game, handed in for
// best-spot-the-difference-game-20261216-0400 (Node 22, standard library only).
//
// The game itself is the static site under game/: five procedurally painted
// scenes (harbour market, clockmaker's bench, rooftop garden, night
// platform, bakery window), each shown as two near-identical pictures side
// by side with 8-12 deliberate differences, thick found markers, a large
// remaining counter, a countdown with wrong-click penalties, limited hints
// on a cooldown, streaks, keyboard play and synthesised WebAudio sounds.
// It loads no library and makes no network request.
//
// This program copies game/ and screenshots/ beside it into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and
// writes dossier.json with the vendored make.fun library, byte-identical
// to buildDossier's own output.
//
// Play it locally:  node serve.ts   then open http://localhost:8080
// Check the hand-in: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = {
  title: 'Second Look',
  slug: 'best-spot-the-difference-game-20261216-0400',
  scenes: [
    'Harbour Market at Dusk (8 differences)',
    "The Clockmaker's Bench (9 differences)",
    'Rooftop Garden (10 differences)',
    'The Night Platform (11 differences)',
    'The Bakery Window (12 differences)',
  ],
  features: [
    'twin pictures filling the frame, markers mirrored on both',
    'large remaining counter, countdown bar, -5s wrong-click penalty',
    'limited hints on an 18s cooldown, streak scoring, star ratings',
    'mouse and keyboard (H hint, R restart, 1-5 and arrows for scenes)',
    'procedural canvas art and WebAudio sounds, fully offline',
  ],
};

// The scorer's caps: at most 4 screenshots of 256 KiB, and the game tree
// limits buildDossier enforces. text_max_bytes shapes the dossier text.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
}

function screenshotSummary(): string[] {
  const dir = join(here, 'screenshots');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => !name.startsWith('.'))
    .sort()
    .map((name) => `${name} (${statSync(join(dir, name)).size} bytes)`);
}

copyEntry();
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}

if (process.exitCode !== 1) {
  console.log(`${ENTRY.title} — ${ENTRY.slug}`);
  for (const scene of ENTRY.scenes) console.log(`  scene: ${scene}`);
  for (const feature of ENTRY.features) console.log(`  feature: ${feature}`);
  for (const shot of screenshotSummary()) console.log(`  screenshot: ${shot}`);
  console.log(`dossier.json written to ${join(out, 'dossier.json')}`);
}
