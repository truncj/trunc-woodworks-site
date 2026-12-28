import { useEffect, useState } from 'react';
import savedVideos from '../data/tiktok.json';
import { TIKTOK_HANDLE, TIKTOK_VIDEOS } from '../constants';
import { TikTokVideo } from '../types';

// The live copy of the list, so a new video shows up without deploying the site again
const LIST_URL =
  'https://raw.githubusercontent.com/truncj/trunc-woodworks-site/main/data/tiktok.json';

const isVideoList = (data: unknown): data is TikTokVideo[] =>
  Array.isArray(data) &&
  data.length > 0 &&
  data.every((v) => /^\d+$/.test(v?.id) && typeof v.caption === 'string');

// Newest first, with our own titles where we have them, then any kept videos TikTok no longer lists
const withKept = (latest: TikTokVideo[]) => [
  ...latest.map((v) => TIKTOK_VIDEOS.find((kept) => kept.id === v.id) ?? v),
  ...TIKTOK_VIDEOS.filter((kept) => !latest.some((v) => v.id === kept.id)),
];

const VideoGrid = () => {
  const [latest, setLatest] = useState<TikTokVideo[]>(savedVideos);

  useEffect(() => {
    const request = new AbortController();
    fetch(LIST_URL, { signal: request.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isVideoList(data)) setLatest(data);
      })
      .catch(() => {
        // Offline or blocked: the list saved with the site is already showing
      });
    return () => request.abort();
  }, []);

  return (
    <div className="video-grid">
      {withKept(latest).map((v) => (
        <div key={v.id}>
          <div className="frame">
            <iframe
              src={`https://www.tiktok.com/embed/v2/${v.id}`}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              title={v.caption || 'TikTok video'}
              loading="lazy"
            />
          </div>
          <p>{v.caption}</p>
          <a
            className="link"
            href={`https://www.tiktok.com/@${TIKTOK_HANDLE}/video/${v.id}`}
            target="_blank"
            rel="noreferrer"
          >
            Watch on TikTok
          </a>
        </div>
      ))}
    </div>
  );
};

export default VideoGrid;
