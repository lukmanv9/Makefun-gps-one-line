// GPS one-liner: writes the entry line to /output/entry.txt.
// Revised 2026-12-08 (hyper-specificity): line verified against the kit gate (UTF-8, 145 chars / 147 bytes, within the 1-200 cap). GPS calmly commits to the wrong turn — four times into the same cornfield.
// Test: run with MAKEFUN_OUTPUT_DIR set; entry.txt must contain exactly LINE.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "In 200 metres, turn left into the cornfield — I know it looks wrong, but I have sent you here four times now and I am committed to this decision.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
