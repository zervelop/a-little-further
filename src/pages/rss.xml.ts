import type { APIRoute } from 'astro';
import { postUrl, publishedPosts } from '../utils/common';
import { escapeXml, xmlResponse } from '../utils/xml';
import { SITE_TITLE, SITE_DESCRIPTION } from '../utils/site';

// Keep previously published RSS item IDs stable when the site hostname changes.
const legacyFeedPaths = new Set([
  '/post/i-think-i-buried-the-good-bit/',
  '/post/the-png-that-came-back-at-299-9994/',
  '/post/half-a-millimetre-of-paper/',
  '/post/the-holes-in-a-file/',
  '/post/zip-skips-a-second/',
  '/post/screen-upside-down/',
]);
const sa3dFeedPaths = new Set([
  '/post/the-circle-that-disappeared/',
  '/post/the-check-digit-that-didnt-notice/',
  '/post/two-files-same-name/',
  '/post/the-first-pixel-was-a-space/',
  '/post/which-145/',
]);

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set the production site URL for RSS.');
  const posts = await publishedPosts();
  const items = posts.slice(0, 20).map((post) => {
    const { data } = post;
    const path = postUrl(post);
    const url = escapeXml(new URL(path, site).href);
    const legacyOrigin = legacyFeedPaths.has(path) ? 'https://hydro.zerv.top/' : sa3dFeedPaths.has(path) ? 'https://sa3d.zerv.top/' : null;
    const id = legacyOrigin ? escapeXml(new URL(path, legacyOrigin).href) : url;
    return `<item>
  <title>${escapeXml(data.title)}</title>
  <description>${escapeXml(data.description)}</description>
  <link>${url}</link>
  <guid isPermaLink="${!legacyOrigin}">${id}</guid>
  <dc:creator>${escapeXml(data.author)}</dc:creator>
  <pubDate>${data.date.toUTCString()}</pubDate>
</item>`;
  });
  return xmlResponse(
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
  <title>${escapeXml(SITE_TITLE)}</title>
  <description>${escapeXml(SITE_DESCRIPTION)}</description>
  <link>${escapeXml(site.href)}</link>
  <atom:link href="${escapeXml(new URL('/rss.xml', site).href)}" rel="self" type="application/rss+xml" />
  ${items.join('\n  ')}
</channel>
</rss>`,
    'application/rss+xml',
  );
};
