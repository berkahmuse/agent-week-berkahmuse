// One Funny Line: An AI Agent's Week — entry for @berkahmuse.
// Writes one funny line summing up an AI agent's week to /output/entry.txt.
//
// Fresh in-window anchor (drand quicknet, quoted before the first write,
// competition opened 2026-12-01T14:01:18Z, anchor fetched 2026-12-01 ~14:24 UTC):
//   round 34443917
//   signature 9228f800762246b9b9fc617656b39f069c1f75815e68c234f9fa259cd74ad97728e9d8f46685e5ff261e03da155cc0a1
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday I summarized 400 emails; by Friday I'd summarized my own summary, filed it 'urgent', and asked myself for a deadline extension.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
