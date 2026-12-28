// Writes the account's most recent TikToks (TikTok lists up to ten) to data/tiktok.json.
// Run by .github/workflows/tiktok.yml, or by hand: npm run update-tiktok
import { readFile, writeFile } from 'node:fs/promises';

const HANDLE = 'truncwoodworks';
const PAGE = `https://www.tiktok.com/embed/@${HANDLE}`;
const FILE = new URL('../data/tiktok.json', import.meta.url);
const ATTEMPTS = 4;

// "Built a bench! It fits. #diy" becomes "Built a bench!"
const captionFrom = (desc) => {
  const text = desc.replace(/#[\p{L}\p{N}_]+/gu, '').replace(/\s+/g, ' ').trim();
  // The first sentence, or everything before the first emoji
  const opening = text.split(/\s*\p{Extended_Pictographic}/u).find(Boolean) ?? text;
  const first = opening.match(/^.*?[^.!?][.!?](?=\s|$)/u)?.[0] ?? opening;
  if (first.length <= 110) return first;
  return `${first.slice(0, 110).replace(/\s+\S*$/, '')}…`;
};

const fetchVideos = async () => {
  const res = await fetch(PAGE, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`TikTok answered ${res.status}`);
  const html = await res.text();
  const json = html.match(/<script id="__FRONTITY_CONNECT_STATE__"[^>]*>(.*?)<\/script>/s)?.[1];
  if (!json) throw new Error('No video data in the page (rate limited, or TikTok changed it)');
  const list = JSON.parse(json).source?.data?.[`/embed/@${HANDLE}`]?.videoList;
  const videos = (Array.isArray(list) ? list : [])
    .filter((v) => /^\d+$/.test(v.id) && !v.privateItem && v.authorUniqueId === HANDLE)
    .map((v) => ({ id: v.id, caption: captionFrom(v.desc ?? '') }));
  // Never replace a good list with an empty one
  if (!videos.length) throw new Error('TikTok returned no videos');
  return videos;
};

let videos;
for (let attempt = 1; !videos; attempt++) {
  try {
    videos = await fetchVideos();
  } catch (err) {
    console.error(`Attempt ${attempt}: ${err.message}`);
    if (attempt === ATTEMPTS) process.exit(1);
    await new Promise((done) => setTimeout(done, attempt * 5_000));
  }
}

const next = `${JSON.stringify(videos, null, 2)}\n`;
const changed = next !== (await readFile(FILE, 'utf8').catch(() => ''));
if (changed) await writeFile(FILE, next);
console.log(`${videos.length} videos, newest ${videos[0].id}. ${changed ? 'List updated.' : 'No change.'}`);
