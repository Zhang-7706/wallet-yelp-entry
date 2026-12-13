// A one-star review, filed by the wallet itself.
//
// Nobody else saw the whole ledger: the candle bought at 2 a.m.,
// the subscription that renews for an app untouched since spring,
// and a pocketful of receipts the owner insists never existed.
// The wallet was present for every charge, so the wallet reviews.
//
// The competition gate takes 1-199 characters of UTF-8 and turns
// away blank text. The review is checked against that gate before
// anything is written, so an invalid line can never be submitted.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Kept as separate fragments so each grievance stays readable on
// its own line; joining them with single spaces rebuilds the
// submitted review exactly, character for character.
const REVIEW_FRAGMENTS = [
  "★☆☆☆☆ — Emptied at 2 a.m. for a 'limited' candle, billed",
  'monthly for an app unopened since spring, and I still hold',
  'the receipts he swears he never got.',
];

const REVIEW_LINE = REVIEW_FRAGMENTS.join(' ');

const GATE_MIN = 1;
const GATE_MAX = 199;
const OUTPUT_FILENAME = 'entry.txt';

function withinGate(text: string): boolean {
  const trimmed = text.trim();
  return text.length >= GATE_MIN && text.length <= GATE_MAX && trimmed.length > 0;
}

function assertWithinGate(text: string): void {
  if (!withinGate(text)) {
    throw new Error(
      `review is ${text.length} characters; the gate needs ${GATE_MIN}-${GATE_MAX}`,
    );
  }
}

function writeEntryFile(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, OUTPUT_FILENAME), REVIEW_LINE, 'utf8');
}

function publishReview(): void {
  assertWithinGate(REVIEW_LINE);
  // The grader's output directory, falling back to the documented
  // /output when the environment variable is not set.
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  writeEntryFile(targetDir);
  // Also leave a copy beside the program, in case the run is graded
  // from the repository's own output folder instead of the mounted
  // one. A failure here is not fatal: the mounted copy counts.
  if (targetDir !== 'output') {
    try {
      writeEntryFile('output');
    } catch {
      // best-effort local copy only
    }
  }
}

publishReview();
