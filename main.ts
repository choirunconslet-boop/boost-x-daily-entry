// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry itself is the X posts: up to 4 posts of the entrant's own on X, each a quote
// of (or a direct reply to) a different newest post of @makefunai, carrying make.fun
// and/or @makefunai plus the entrant's play code. This program only hands in their
// addresses. It reads POSTS.json from the repository root, checks that it parses as
// an object with a "posts" array, and copies it unchanged to /output/POSTS.json,
// where the house's gate reads it. Nothing this program writes about the posts is
// scored — the house reads the posts themselves from X.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(BOT_DIR, 'POSTS.json');

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(postsPath, 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read as JSON from ${postsPath}: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be a JSON object with a "posts" array');
  process.exit(1);
}

// The bounty takes 1 to 4 posts: an empty list names no entry, and a list
// of more than 4 is refused even where some of them repeat.
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
