// Boost-X Daily 2300 entrypoint.
//
// Copies POSTS.json into $MAKEFUN_OUTPUT_DIR (falling back to ./out),
// byte for byte. The house reads POSTS.json from the repository and
// the posts themselves from X; this program only has to finish with
// exit code 0 and write identical bytes on every run.
//
// The source is read from MAKEFUN_BOT_DIR when the harness sets it,
// otherwise from this file's own directory, so the program works both
// under the grader and when run by hand from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");

try {
  const posts = readFileSync(join(botDir, "POSTS.json"));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "POSTS.json"), posts);
} catch (err) {
  console.error(`main.ts: failed to copy POSTS.json from ${botDir} to ${outDir}: ${err.message}`);
  process.exit(1);
}
