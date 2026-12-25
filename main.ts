// Entry for make.fun "Late Again: The One-Line Excuse
// Contest": one funny excuse, at most 160 characters, written
// to /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text =
  "I'm late because my alarm and I are in a long-distance " +
  'relationship now: it goes off at seven, I hear about it at ' +
  'nine, and neither of us commits.';

const chars = [...text].length;
if (chars > 160) throw new Error(`excuse too long: ${chars}`);
if (text.includes('\n')) throw new Error('excuse must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text + '\n', 'utf8');
console.log(`wrote ${chars}/160 chars`);
