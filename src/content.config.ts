import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string().optional(),
    title_en: z.string().optional(),
    subtitle_en: z.string().optional(),
    type: z.enum(['working-paper', 'method']),
    version: z.string(),
    status: z.enum(['draft', 'published']),
    published: z.coerce.date(),
    authors: z.array(
      z.object({
        name: z.string(),
        name_en: z.string().optional(),
        orcid: z.string().optional(),
        affiliation: z.string().optional(),
      })
    ),
    keywords_zh: z.array(z.string()).default([]),
    keywords_en: z.array(z.string()).default([]),
    methods: z.array(z.string()).default([]),
    data_availability: z.string().optional(),
    license: z.string().default('CC BY-NC 4.0'),
    pdf: z.string().nullable().optional(),
    doi: z.string().nullable().optional(),
    changelog: z
      .array(
        z.object({
          version: z.string(),
          date: z
            .union([z.date(), z.string()])
            .transform(d => (d instanceof Date ? d.toISOString().slice(0, 10) : d)),
          note: z.string(),
        })
      )
      .default([]),
  }),
});

// 最新動態：一則一個 .md，檔名建議 YYYY-MM-DD-slug.md（檔名即網址）。
// 底線開頭的檔案（例如 _template.md）不會被讀取。
const news = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/news' }),
  schema: z
    .object({
      title: z.string(),
      title_en: z.string().optional(),
      date: z.coerce.date(),
      category: z.enum(['media', 'event', 'release', 'announcement']),
      summary: z.string(),
      draft: z.boolean().default(false),
      cover: z.string().optional(),
      cover_alt: z.string().optional(),
      // 照片出處，例如「南投縣政府」；會顯示為「照片來源：…」（使用政府網站照片時必填，依其資料開放宣告須註明出處）
      cover_credit: z.string().optional(),
      // 外部網址（https://…）或站內路徑（/book/）
      link: z
        .string()
        .refine((v) => /^https?:\/\//.test(v) || v.startsWith('/'), 'link 需為 https:// 網址或 / 開頭的站內路徑')
        .optional(),
      link_label: z.string().optional(),
      // media
      source: z.string().optional(),
      // event
      event_start: z.coerce.date().optional(),
      event_end: z.coerce.date().optional(),
      location: z.string().optional(),
      register_url: z.string().url().optional(),
      // release
      product: z.string().optional(),
      version: z.string().optional(),
    })
    .superRefine((d, ctx) => {
      const need = (cond: unknown, field: string, why: string) => {
        if (!cond) ctx.addIssue({ code: z.ZodIssueCode.custom, path: [field], message: why });
      };
      if (d.category === 'media') {
        need(d.source, 'source', '媒體報導需填 source（媒體名稱）');
        need(d.link, 'link', '媒體報導需填 link（原報導網址）');
      }
      if (d.category === 'event') need(d.event_start, 'event_start', '活動需填 event_start（活動日期）');
      if (d.category === 'release') need(d.product, 'product', '版本更新需填 product（產品代號，例如 g-rapx）');
    }),
});

export const collections = { research, news };
