// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// The entry itself is a set of posts on X: each one quotes, or replies
// directly to, a different one of make.fun's newest posts on x.com/makefunai,
// carries make.fun (or @makefunai) and the entrant's play code in its own
// words, and is named in POSTS.json. The house reads the posts' reposts,
// quotes and likes from X; nothing this program writes about them is scored.
//
// All this program has to do is copy POSTS.json from the repository root
// to the output directory, where the gate reads it.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(
    `Could not copy POSTS.json out of ${botDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
