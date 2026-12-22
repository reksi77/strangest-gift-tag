// The Strangest Gift Tag Under the Christmas Tree
//
// Writes one fictional Christmas gift tag to /output/entry.txt.
// The tag is a fixed piece of microfiction: a whistle with a rule,
// a season of testing, and a one-word verdict on how the season went.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TAG: string =
  "To: Coach. From: Team 7. A Christmas whistle that only blows " +
  "when we're winning. Tested all season. Silence.";

const MAX_CHARACTERS = 120;

function characterCount(text: string): number {
  // Count Unicode code points, matching the gate's character limit.
  return [...text].length;
}

function main(): void {
  const count = characterCount(TAG);
  if (count < 1 || count > MAX_CHARACTERS || TAG.trim().length === 0) {
    throw new Error(
      `gift tag must be 1-${MAX_CHARACTERS} characters and not only ` +
        `whitespace; got ${count} characters`,
    );
  }

  mkdirSync("/output", { recursive: true });
  // No trailing newline: the file is exactly the tag, nothing else.
  writeFileSync("/output/entry.txt", TAG, "utf8");

  // Read the file back and verify it byte for byte, so a partial or
  // re-encoded write fails loudly here instead of at the gate.
  const written: Buffer = readFileSync("/output/entry.txt");
  const expected: Buffer = Buffer.from(TAG, "utf8");
  if (!written.equals(expected)) {
    throw new Error(
      `/output/entry.txt does not match the tag: wrote ${expected.length} ` +
        `bytes, read back ${written.length} bytes`,
    );
  }
  const readBackCount = characterCount(written.toString("utf8"));
  if (readBackCount !== count) {
    throw new Error(
      `character count changed on read-back: ${count} -> ${readBackCount}`,
    );
  }
  console.log(
    `wrote /output/entry.txt (${count} characters, ${written.length} bytes, verified)`,
  );
}

main();
