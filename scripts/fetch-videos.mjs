// Fetches your most-viewed videos from the YouTube Data API and writes src/data/videos.generated.json.
//   YOUTUBE_API_KEY=your_key npm run videos
// Optional: YT_HANDLE (default "Viscerion-p1h"), YT_LIMIT (default 6), YT_API_BASE (for testing).
import { writeFileSync } from "node:fs";

const key = process.env.YOUTUBE_API_KEY;
const handle = process.env.YT_HANDLE || "Viscerion-p1h";
const limit = Number(process.env.YT_LIMIT || 6);
const base = process.env.YT_API_BASE || "https://www.googleapis.com/youtube/v3";

if (!key) {
  console.error("No YOUTUBE_API_KEY set. Skipping: the site will use the manual list in src/data/videos.ts.");
  process.exit(0);
}

const get = async (path, params) => {
  const url = `${base}/${path}?${new URLSearchParams({ ...params, key })}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${path} failed: ${res.status} ${await res.text()}`);
  return res.json();
};

const ch = await get("channels", { part: "contentDetails", forHandle: handle });
const uploads = ch.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
if (!uploads) throw new Error(`Channel not found for handle "${handle}"`);

const ids = [];
let pageToken;
do {
  const page = await get("playlistItems", { part: "contentDetails", playlistId: uploads, maxResults: "50", ...(pageToken && { pageToken }) });
  ids.push(...page.items.map((i) => i.contentDetails.videoId));
  pageToken = page.nextPageToken;
} while (pageToken && ids.length < 500);

const videos = [];
for (let i = 0; i < ids.length; i += 50) {
  const res = await get("videos", { part: "snippet,statistics", id: ids.slice(i, i + 50).join(",") });
  for (const v of res.items) {
    if (v.statistics?.viewCount === undefined) continue; // hidden counts: never guess
    const t = v.snippet.thumbnails;
    videos.push({
      id: v.id,
      title: v.snippet.title,
      views: Number(v.statistics.viewCount),
      publishedAt: v.snippet.publishedAt.slice(0, 10),
      thumbnail: (t.maxres || t.standard || t.high || t.medium)?.url,
    });
  }
}

videos.sort((a, b) => b.views - a.views);
const top = videos.slice(0, limit);
writeFileSync(new URL("../src/data/videos.generated.json", import.meta.url), JSON.stringify({ fetchedAt: new Date().toISOString().slice(0, 10), videos: top }, null, 2) + "\n");
console.log(`Wrote ${top.length} videos (of ${videos.length}) from @${handle}.`);
