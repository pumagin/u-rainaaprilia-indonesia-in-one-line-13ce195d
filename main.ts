// Indonesia in One Line — make.fun entry (program/v1, Node 22+).
// Writes a single vivid line (<= 280 chars) promoting Indonesia to
// <output dir>/entry.txt. The output dir is honoured exactly as the
// grader mounts it: never deleted, never recreated.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

// One line, one picture: dawn on a volcano, street-food smoke in the
// capital's traffic, and a dragon on a beach no postcard got right.
const LINE =
  "In Indonesia, dawn breaks over Bromo's smoking crater, satay smoke curls through Jakarta's scooter snarl, and a Komodo dragon blinks at you from a beach no postcard ever got right — book the ticket.";

if (LINE.length > 280) {
  throw new Error(`Entry is ${LINE.length} chars, over the 280-char limit.`);
}
if (!LINE.trim()) {
  throw new Error("Entry must not be blank.");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-char entry to ${join(dir, "entry.txt")}`);
