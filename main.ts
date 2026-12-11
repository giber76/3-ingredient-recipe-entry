// The 3-Ingredient Home Recipe That Tastes Expensive (Node 22, stdlib only).
// Writes entry.txt verbatim to /output/entry.txt. One line, 152 characters,
// inside the 160-character gate.
//
// Why this line: exact quantities (200g 60% chocolate, 115g butter, 4 eggs),
// one clear trick (whip the eggs to pale ribbons, then fold, so the torte
// needs no flour or sugar), exact bake (170C, 22 min) and a sensory endpoint
// (centre trembles) that promises silk rather than cake. A complete dessert
// from three cheap supermarket ingredients, distinct from the field of
// brown-butter pasta, miso and chicken-thigh lines.
//
// Outside the grader: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = readFileSync(new URL('./entry.txt', import.meta.url), 'utf8');
if (entry.length < 1 || entry.length > 160) throw new Error(`entry is ${entry.length} characters, outside the 1-160 gate`);
if (entry.endsWith('\n') || entry.split('\n').length !== 1) throw new Error('entry must be exactly one line with no trailing newline');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);
