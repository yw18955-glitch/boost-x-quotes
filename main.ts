// Entry program for the make.fun Boost X bounty (Node 22+, standard library only).
// It copies POSTS.json from the repository root to the output directory and exits 0.
// The entry itself is the four X posts POSTS.json names: each one quotes a different
// @makefunai post, from the same public account, with make.fun / @makefunai and the
// entrant's play code in its own words. The house reads POSTS.json from the repository
// and the posts' reposts, quotes and likes from X; nothing this program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Check the list before copying it: it must be {"posts": [...]} with 1 to 4
// https://x.com/<handle>/status/<id> addresses, so a typo fails loudly here
// instead of slipping through to the house's gate.
const postsPath = join(BOT_DIR, 'POSTS.json');
const parsed = JSON.parse(readFileSync(postsPath, 'utf8')) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must hold a "posts" list of 1 to 4 addresses');
  process.exit(1);
}
for (const address of parsed.posts) {
  if (typeof address !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(address)) {
    console.error(`Not an X post address: ${String(address)}`);
    process.exit(1);
  }
}
// A post named twice in the list is read once by the house, so flag it here
// instead of silently handing in a shorter list than intended.
if (new Set(parsed.posts).size !== parsed.posts.length) {
  console.error('POSTS.json names the same post more than once');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
