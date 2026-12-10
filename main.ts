// Entry program: a coffee run that turned into a race.
// Writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "At 7:10 on 5th Street I stepped out for coffee, got swept into the city marathon, had bib 4417 pinned on me at mile 3, and could not exit until mile 12, so I finished ninth, in slippers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
