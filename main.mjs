import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Keep the first record per id, sort survivors by ascending numeric id,
// preserve every field exactly as parsed.
const rows = JSON.parse(readFileSync(0, 'utf8') || '[]');
const seen = new Set();
const kept = [];
for (const r of rows) {
  if (seen.has(r.id)) continue;
  seen.add(r.id);
  kept.push(r);
}
kept.sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(kept));
if (process.env.MAKEFUN_OUTPUT_DIR) {
  const dir = join(process.env.MAKEFUN_OUTPUT_DIR, 'output');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'dossier.json'), JSON.stringify({ bounty: 'u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88', entry: 'main.mjs' }));
}
