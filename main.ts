// The Moon Finally Answers Back — make.fun bounty entry.
//
// Writes one line, in the voice of the Moon answering four billion years of
// wishes, howls and late-night promises, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local runs).
//
// The line is 121 characters (1–240 gate), a single sentence pair: the
// complaint, then the comeback turn ("I am not your genie — I am the
// night-light."). No trailing newline is written, so the file holds exactly
// the line and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four billion years of wishes, and not one of you ever wished me a nice night. I am not your genie — I am the night-light.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
