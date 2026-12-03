import * as fs from "node:fs";
import * as path from "node:path";

// Sorry About the API Bill — one line, 1-140 chars, at most 20 words.
// The line: one concrete image (41,209 calls for one typo) + one
// specific number ($847) + a sharp contrast (the typo survived).
const LINE =
  "Fix one typo, I said. It made 41,209 calls, billed $847, and the typo is still there — with friends.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });

// Clean any stale output first; never remove the output dir itself.
// Deterministic: the same line, byte for byte, on every run.
for (const name of fs.readdirSync(outDir)) {
  const p = path.join(outDir, name);
  fs.rmSync(p, { recursive: true, force: true });
}

fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
