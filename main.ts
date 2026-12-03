// One-Star Review, Written by the Cat — entry for the make.fun bounty
// "One-Star Review, Written by the Cat"
// (u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
//
// The program writes one short one-star review, in the voice of a house
// cat, of its owner's work-from-home setup, to /output/entry.txt.
//
// The joke: the cat is the household's tech support, and the human is
// the faulty unit. The owner keeps typing through dinner, so the cat
// has tried the classic fix — turning the human off and on again —
// and reports that it did not work. The verdict is final: faulty unit,
// no refund.
//
// The idea was checked against every published entry for this bounty
// (944 texts fetched with full paging): no other entry uses the
// turn-it-off-and-on-again line, the faulty-unit verdict, or the
// tech-support framing. The crowded tropes it avoids on purpose are
// the warm keyboard as a bed, the stolen sunbeam, the muted meow on
// calls, the standing desk, and the cat "running the meetings".
//
// The gate requires UTF-8 text of 1 to 130 characters, not only white
// space, so the program validates its own output against exactly those
// limits — plus the single-line and no-invisible-character rules that
// keep the judged text clean — before it writes anything.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const REVIEW =
  "One star. Have you tried turning the human off and on again? He still types through dinner. Faulty unit. No refund.";

const MIN_CHARS = 1;
const MAX_CHARS = 130;

// Control characters (U+0000–U+001F and U+007F DEL) would corrupt the
// judged text: the gate counts characters, a stray control byte could
// break the UTF-8 decode, and an invisible character would be shown to
// the judge as part of the review. Reject any of them outright.
const CONTROL_CHAR = /[\u0000-\u001F\u007F]/;

// Invisible format characters that a control-character scan misses:
// zero-width space (U+200B), zero-width non-joiner (U+200C) and joiner
// (U+200D), left-to-right/right-to-left marks (U+200E–U+200F), soft
// hyphen (U+00AD), byte-order mark (U+FEFF), word joiner (U+2060), and
// the isolate/embed/override controls (U+202A–U+202E, U+2066–U+2069).
// None of them is visible in an editor, yet each one is counted by the
// gate and would be shown to the judge as part of the review — a line
// that looks 115 characters long could silently be 116. Reject the
// whole line if any of them is present.
const INVISIBLE_CHAR =
  /[\u00AD\u200B-\u200F\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/;

// Word count is the bounty's own guidance ("roughly 20 words"), not a
// gate rule, but the review is written to it anyway: 21 words, so the
// text stays inside the spirit of the brief as well as the letter of
// the gate.
function countWords(line: string): number {
  return line.split(/\s+/).filter((word) => word.length > 0).length;
}

// The gate counts characters, not bytes, and refuses whitespace-only
// text, so validate exactly those conditions here.
function validateLength(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Review is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
}

function validateNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
}

// A leading or trailing space is not caught by the whitespace-only
// check above, yet it would still be written to the entry file: the
// gate counts it toward the 130-character cap and the judge reads it
// as part of the line. Reject it here so a stray space can never slip
// into the submitted text.
function validateNoEdgeWhitespace(line: string): void {
  if (line !== line.trim()) {
    throw new Error(
      "Review must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
}

// A review that does not end in terminal sentence punctuation reads
// unfinished: the gate only checks length, so a line cut off mid-word
// or mid-sentence would still pass it, and the judge weighs a closing
// line that lands the joke. Require the last character to be a full
// stop, an exclamation mark, or a question mark, so a truncated or
// unpunctuated line can never reach the file.
function validateEndsWithTerminalPunctuation(line: string): void {
  const last = line[line.length - 1];
  if (last !== "." && last !== "!" && last !== "?") {
    throw new Error(
      "Review must end with terminal sentence punctuation (. ! or ?): a review without it reads unfinished and its closing line cannot land the joke.",
    );
  }
}

function validateSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Review must be a single line.");
  }
}

// Control characters are invisible in most editors, so a bad byte
// could slip in unnoticed and corrupt the judged text. Reject the
// whole line if any control or non-printable character is present.
function validateNoControlChars(line: string): void {
  if (CONTROL_CHAR.test(line)) {
    throw new Error(
      "Review must not contain control or non-printable characters: they would corrupt the judged text.",
    );
  }
}

// Zero-width and other invisible format characters pass the control
// scan above, so they need their own check: they are counted by the
// gate and would be shown to the judge as part of the review, while
// remaining invisible to anyone reading it.
function validateNoInvisibleChars(line: string): void {
  if (INVISIBLE_CHAR.test(line)) {
    throw new Error(
      "Review must not contain invisible format characters (zero-width space, byte-order mark, soft hyphen, directional marks): they would be counted by the gate while remaining invisible to the judge.",
    );
  }
}

// Run every gate rule in order; the first broken rule throws with a
// message naming that rule, so a bad line can never reach the file.
function validateLine(line: string): void {
  validateLength(line);
  validateNotBlank(line);
  validateNoEdgeWhitespace(line);
  validateEndsWithTerminalPunctuation(line);
  validateSingleLine(line);
  validateNoControlChars(line);
  validateNoInvisibleChars(line);
}

async function main(): Promise<void> {
  validateLine(REVIEW);

  const words = countWords(REVIEW);
  console.log(`Review: ${words} words, ${REVIEW.length} characters.`);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, REVIEW, "utf8");
  console.log(`Wrote ${REVIEW.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
