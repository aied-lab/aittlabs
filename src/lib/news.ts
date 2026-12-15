import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsEntry = CollectionEntry<'news'>;
export type NewsCategory = NewsEntry['data']['category'];

export const CATEGORIES: Record<NewsCategory, { label: string; en: string }> = {
  media: { label: '媒體報導', en: 'Press' },
  event: { label: '活動', en: 'Event' },
  release: { label: '版本更新', en: 'Release' },
  announcement: { label: '公告', en: 'Announcement' },
};

// 已知產品：版本更新會自動連回產品頁。其他產品名稱直接顯示 product 欄位原文。
export const PRODUCTS: Record<string, { name: string; href?: string }> = {
  'g-rapx': { name: 'G-RapX', href: '/products/g-rapx/' },
  'grx-warroom': { name: 'G-RapX 資安戰情演練系統' },
  'ai-interviewer': { name: 'AI Interviewer' },
  icoach360: { name: 'iCoach360' },
  icoachgo: { name: 'iCoachGo' },
  pptutor: { name: 'PPTutor' },
  systemaster: { name: 'Systemaster' },
  ipersonax: { name: 'iPersonaX' },
  courstart: { name: 'Courstart.ai' },
};

export const productName = (slug: string) => PRODUCTS[slug]?.name ?? slug;

/** 依日期新到舊。草稿只在本機開發（npm run dev）時出現，正式建置一律排除。 */
export async function getNews(filter?: (e: NewsEntry) => boolean): Promise<NewsEntry[]> {
  const all = await getCollection('news', (e) => (import.meta.env.DEV || !e.data.draft) && (!filter || filter(e)));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const hasBody = (e: NewsEntry) => Boolean(e.body && e.body.trim());

/** 有內文 → 站內頁；沒有內文但有 link → 直接外連；都沒有 → 不可點。 */
export function linkOf(e: NewsEntry): { href: string; external: boolean } | null {
  if (hasBody(e)) return { href: `/news/${e.id}/`, external: false };
  if (e.data.link) return { href: e.data.link, external: /^https?:\/\//.test(e.data.link) };
  return null;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** 日期以 UTC 取值，避免時區把 2026-12-11 顯示成 12-10。 */
export const isoDate = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

export const formatDate = (d: Date) => `${d.getUTCFullYear()} 年 ${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`;

export function formatRange(start: Date, end?: Date) {
  if (!end || isoDate(end) === isoDate(start)) return formatDate(start);
  if (start.getUTCFullYear() === end.getUTCFullYear()) {
    return `${formatDate(start)} – ${end.getUTCMonth() + 1} 月 ${end.getUTCDate()} 日`;
  }
  return `${formatDate(start)} – ${formatDate(end)}`;
}
