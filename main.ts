// boost-x-daily-20261129-2300 — the entry is the posts on X, named in POSTS.json.
// This program only reads POSTS.json and copies it to the output directory, then prints a
// short summary so a run leaves a readable trace. Node 22, standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed: unknown = JSON.parse(raw);
const posts = (parsed as { posts?: unknown }).posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must hold {"posts": [1 to 4 addresses]}');
  process.exit(1);
}

const ids = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+/.test(post)) {
    console.error(`not a post address: ${String(post)}`);
    process.exit(1);
  }
  const id = post.match(/\/status\/(\d+)/)?.[1] ?? post;
  if (ids.has(id)) {
    console.error(`the same post is named twice: ${id}`);
    process.exit(1);
  }
  ids.add(id);
}

copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log(`${posts.length} post(s) copied to ${join(outputDir, 'POSTS.json')}`);
