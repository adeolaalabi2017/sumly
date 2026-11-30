/**
 * Submit all URLs from out/sitemap.xml to IndexNow (Bing, Yandex, Naver).
 * Run after `bun run build` and deploy: `bun run indexnow`
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sumly.cc";
const HOST = new URL(SITE_URL).host;
const KEY = "70c4ae992c1c232137a9432acfc35162";

const xml = readFileSync(join(process.cwd(), "out/sitemap.xml"), "utf8");
const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);

if (urls.length === 0) {
  console.error("No <loc> URLs found in out/sitemap.xml");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList: urls,
  }),
});

console.log(`IndexNow ${res.status} ${res.statusText} (${urls.length} URLs)`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
