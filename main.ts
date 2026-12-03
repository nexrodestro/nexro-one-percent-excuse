// The One Percent Excuse — u-pad1221-the-one-percent-excuse-81abf91a
//
// A laptop, first person, quoting the "all-day battery" promise back
// at the people who sold it to it — and discovering, at 10 a.m.,
// that it is already at 1%.
//
// Writes exactly one line (51 bytes, no trailing newline) to
// /output/entry.txt:
//
//   All-day battery, they said. I'm at 1%. It's 10 a.m.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "All-day battery, they said. I'm at 1%. It's 10 a.m.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

// Deterministic by construction: one constant string, one write,
// no clock, no randomness, no trailing newline. The file is
// byte-identical on every run.

