import type { APIRoute } from 'astro';
import { getPosts } from '../lib/content';
import { site } from '../data/site';

const escapes: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};
const xml = (s: string) => s.replace(/[&<>"']/g, (c) => escapes[c]);

export const GET: APIRoute = async ({ site: origin }) => {
  const url = (path: string) => xml(new URL(path, origin).href);
  const posts = await getPosts();

  const items = posts.map(({ id, data }) =>
    [
      '    <item>',
      `      <title>${xml(data.title)}</title>`,
      `      <link>${url(`/blog/${id}`)}</link>`,
      `      <guid isPermaLink="true">${url(`/blog/${id}`)}</guid>`,
      `      <pubDate>${data.date.toUTCString()}</pubDate>`,
      ...(data.summary ? [`      <description>${xml(data.summary)}</description>`] : []),
      ...data.tags.map((tag) => `      <category>${xml(tag)}</category>`),
      '    </item>',
    ].join('\n')
  );

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(`${site.domain} notebook`)}</title>
    <link>${url('/blog')}</link>
    <atom:link href="${url('/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>${xml(site.description)}</description>
    <language>en-gb</language>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
