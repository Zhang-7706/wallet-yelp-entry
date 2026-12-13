// Your Wallet's One-Line Yelp Review of Your Spending
//
// The wallet speaks as the only witness: a 2 a.m. impulse candle, a zombie subscription, and receipts that contradict the owner's memory. One star, because it was there for all of it.
//
// The gate accepts 1 to 199 characters of UTF-8 text and rejects
// whitespace-only output, so this program validates its line before
// writing it rather than submitting something invalid.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "★☆☆☆☆ — Emptied at 2 a.m. for a 'limited' candle, billed monthly for an app unopened since spring, and I still hold the receipts he swears he never got.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
    throw new Error(`entry is ${line.length} characters; gate needs 1-199`);
  }
}

function persist(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), ENTRY, 'utf8');
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
persist(outDir);
if (outDir !== 'output') {
  try { persist('output'); } catch { /* mounted dir is the one that counts */ }
}
