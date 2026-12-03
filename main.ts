// Entry program for the make.fun bounty boost-x-daily-20261203-0800.
// It reads POSTS.json from the repository root and copies it byte-for-byte
// to /output/POSTS.json, so a second run writes exactly the same bytes.
// The house counts the reposts, quotes and likes of these posts itself.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const postsBytes = readFileSync(join(repoRoot, "POSTS.json"));
const parsed = JSON.parse(postsBytes.toString("utf8")) as { posts: string[] };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post URL under posts");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", postsBytes);
console.log(`Copied ${parsed.posts.length} post URLs from POSTS.json to /output/POSTS.json`);
for (const url of parsed.posts) {
  console.log(url);
}
