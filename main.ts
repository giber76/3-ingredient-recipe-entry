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
// Recipe trick note: the whipped-egg ribbons replace flour and sugar, so
// aeration — not added ingredients — gives the torte its structure.
const recipeLine = readFileSync(new URL('./entry.txt', import.meta.url), 'utf8');
const entry = recipeLine;
// Count Unicode code points, not UTF-16 code units: the line contains
// multi-byte characters (° and —), and entry.length would overcount any
// astral character as two, wrongly rejecting a line inside the gate.
const charCount = [...entry].length;
const MAX_ENTRY_CHARS = 160;
if (charCount < 1) throw new Error(`entry is empty; the gate requires 1-${MAX_ENTRY_CHARS} characters`);
if (charCount > MAX_ENTRY_CHARS) throw new Error(`entry is ${charCount} characters, over the ${MAX_ENTRY_CHARS}-character gate`);
if (entry.includes('\r')) throw new Error('entry contains a carriage return; it must be a single plain line');
if (entry.endsWith('\n')) throw new Error('entry ends with a newline; it must have no trailing newline');
if (entry.split('\n').length !== 1) throw new Error('entry spans more than one line; it must be exactly one line');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
