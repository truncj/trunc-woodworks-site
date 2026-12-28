import { useEffect, useRef } from 'react';
import { SOCIAL_LINKS, TIKTOK_HANDLE } from '../constants';

const EMBED_SCRIPT = 'https://www.tiktok.com/embed.js';

/**
 * TikTok's own profile embed: it lists the account's most recent videos (up to ten),
 * so a new post shows up here without touching the site.
 * https://developers.tiktok.com/doc/embed-creator-profiles
 */
const TikTokFeed = () => {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;

    // embed.js rewrites this markup, so it is built here rather than rendered by React
    const quote = document.createElement('blockquote');
    quote.className = 'tiktok-embed';
    quote.cite = `https://www.tiktok.com/@${TIKTOK_HANDLE}`;
    quote.dataset.uniqueId = TIKTOK_HANDLE;
    quote.dataset.embedType = 'creator';

    // Shown until the embed loads, and left in place if it is blocked
    const link = document.createElement('a');
    link.className = 'link';
    link.href = SOCIAL_LINKS.tiktok;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = `See @${TIKTOK_HANDLE} on TikTok`;
    const section = document.createElement('section');
    section.append(link);
    quote.append(section);

    // The script only looks for embeds when it runs, so it is added again on each visit to the tab
    const script = document.createElement('script');
    script.src = EMBED_SCRIPT;
    script.async = true;

    el.replaceChildren(quote, script);
    return () => el.replaceChildren();
  }, []);

  return <div className="tiktok-feed" ref={holder} />;
};

export default TikTokFeed;
