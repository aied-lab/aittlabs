import type { APIRoute } from 'astro';
import { getNews, linkOf, CATEGORIES } from '../../lib/news';

const SITE_URL = 'https://aittlabs.org';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const items = (await getNews()).slice(0, 50);

  const xmlItems = items
    .map((e) => {
      const link = linkOf(e);
      const href = link ? (link.external ? link.href : SITE_URL + link.href) : `${SITE_URL}/news/`;
      return `    <item>
      <title>${esc(e.data.title)}</title>
      <link>${esc(href)}</link>
      <guid isPermaLink="false">aittlabs-news-${esc(e.id)}</guid>
      <pubDate>${e.data.date.toUTCString()}</pubDate>
      <category>${esc(CATEGORIES[e.data.category].label)}</category>
      <description>${esc(e.data.summary)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AI TalenTech Labs 最新動態</title>
    <link>${SITE_URL}/news/</link>
    <atom:link href="${SITE_URL}/news/rss.xml" rel="self" type="application/rss+xml" />
    <description>媒體報導、活動消息、產品版本更新與公司公告</description>
    <language>zh-TW</language>
${xmlItems}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
