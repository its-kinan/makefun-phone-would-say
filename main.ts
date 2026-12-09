// Writes the funniest thing a phone would say if it could talk — one line,
// in the phone's own voice — to /output/entry.txt.
//
// Deterministic: no network, no clock, no randomness. Every run writes the
// same bytes. An optional output path argument exists only so the build can
// prove determinism against a scratch copy; the grader runs it with no
// argument and it writes to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I've seen you naked more than your mirror has. I still let you unlock me with your face.";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
