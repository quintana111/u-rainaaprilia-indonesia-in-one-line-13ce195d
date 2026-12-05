import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const ENTRY =
  "Wake up to sunrise over Mount Bromo's sea of sand, surf Uluwatu at dusk, then eat rendang in a Padang kitchen — Indonesia doesn't ask you to visit, it dares you to leave.\n";

type Treatment = "dir" | "file";

interface Source {
  value: string | undefined;
  treatAs: Treatment;
}

// Candidates in priority order. MAKEFUN_OUTPUT_DIR names a directory,
// OUTPUT_PATH names a file, argv[2] may be either.
const sources: Source[] = [
  { value: process.env.MAKEFUN_OUTPUT_DIR, treatAs: "dir" },
  { value: process.env.OUTPUT_PATH, treatAs: "file" },
  { value: process.argv[2], treatAs: "file" },
];

function destinationOf(src: Source): string | null {
  if (!src.value) return null;
  const p = resolve(src.value);
  if (src.treatAs === "dir") return join(p, "entry.txt");
  if (existsSync(p) && statSync(p).isDirectory()) return join(p, "entry.txt");
  return p;
}

let out = "/output/entry.txt";
for (const src of sources) {
  const d = destinationOf(src);
  if (d !== null) {
    out = d;
    break;
  }
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
