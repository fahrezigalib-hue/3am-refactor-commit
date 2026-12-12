// The 3 A.M. Refactor Commit Message, in One Line — make.fun entry.
// Writes the one-line commit message to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "refactor(db)!: while you slept I dropped the legacy table, its backup, and the comment explaining both; schema is beautifully unencumbered now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
