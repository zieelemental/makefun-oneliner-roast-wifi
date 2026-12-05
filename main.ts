// One Line, No Mercy: Roast Your Wi-Fi
//
// A single brutal line roasting my own Wi-Fi: it lies about full bars
// like a job applicant lying on a CV, then drops the call, freezes the
// film, and only works in the one corner where I never sit.
// Deterministic: no network, no randomness, no file reads — the same
// line every run.
const ROAST =
  "My router shows full bars like a job applicant lying on a CV — then drops the call, freezes the film, and only works in the corner I never sit in.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
