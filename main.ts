// Black Friday Beacon — the hand-in program (Node 22, standard library only).
// It copies this repository's app/ and screenshots/ into the output
// directory and writes /output/dossier.json with the kit's vendored
// make.fun library, exactly as the starter does. The library file
// vendor/makefun-frontend.ts is the kit's copy, unchanged.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy one tree, creating the destination first so an empty source
// directory still lands as an empty directory in the output.
function copyTree(name) {
  const src = join(here, name);
  const dst = join(out, name);
  mkdirSync(dst, { recursive: true });
  if (existsSync(src)) cpSync(src, dst, { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree("app");
copyTree("screenshots");

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
