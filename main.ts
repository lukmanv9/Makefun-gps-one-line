// GPS one-liner: writes the entry line to /output/entry.txt.
// Revised: line verified against the kit gate (UTF-8, 95 chars, within the 1-200 cap).
// Test: run with MAKEFUN_OUTPUT_DIR set; entry.txt must contain exactly LINE.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "You have arrived at your destination — which is news to me, because I lost you three turns ago.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
