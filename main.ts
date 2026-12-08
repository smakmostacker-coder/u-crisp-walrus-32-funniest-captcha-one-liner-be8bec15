import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest CAPTCHA One-Liner — 107 characters, one line.
// The machine confesses it rigged its own test in the very first clause
// ("I hid the 9th traffic light behind a tree"), then counts the human's
// failure out loud ("You found 8"), then closes with fake politeness
// wrapped around the power trip ("Thank you for trying — it still counts
// against you"). Suspicion, tiny power, fake politeness, counted absurdity,
// turn in the first half — per the top-5 lessons (count + consequence +
// a quoted machine voice, no wind-up).
const ENTRY =
  "I hid the 9th traffic light behind a tree. You found 8. Thank you for trying \u2014 it still counts against you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
