// Entry for "The Monday Morning Commit Message" on make.fun.
//
// The entry is a single sentence, at most 200 characters, in the voice of a
// git commit message explaining why production broke on Monday morning. This
// program writes that sentence — and nothing else, no trailing newline — to
// <output dir>/entry.txt, where the sealed gate scorer checks it is UTF-8
// text of 1 to 200 characters and not only white space. The gate is checked
// here first, before writing, so a line that ever drifted over the cap fails
// loudly on my machine instead of silently on the grader.
//
// The line: a Friday 5pm deploy reverted on Monday, with the reveal that
// there never was a staging environment — it was production under a
// different hostname. It opens in imperative commit voice ("Revert ..."),
// names the exact change, and the punchline is an identity reveal, not a
// config detail: we have been testing against production all along.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MESSAGE =
  "Revert Friday's 5pm deploy: CI passed because staging is production with a different hostname.";

function main(): void {
  const chars = [...MESSAGE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`commit message is ${chars} characters, must be 1-200`);
  }
  if (MESSAGE.trim().length === 0) {
    throw new Error("commit message must not be only white space");
  }

  // An empty MAKEFUN_OUTPUT_DIR is treated as unset: `??` alone would
  // keep the empty string and mkdirSync("") would throw.
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR?.trim() ||
    join(dirname(fileURLToPath(import.meta.url)), "out");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), MESSAGE, "utf8");
  console.log(`wrote entry.txt (${chars} chars, ${Buffer.byteLength(MESSAGE, "utf8")} bytes)`);
  console.log(MESSAGE);
}

main();
