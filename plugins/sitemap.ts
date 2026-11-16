import type { Plugin } from 'vite';
import { SITE_URL, ARTICLES } from '../src/seo/articles';

const entry = (loc: string, lastmod: string, changefreq: string, priority: string) =>
  `  <url>\n    <loc>${SITE_URL}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;

// sitemap.xml генерируется на этапе сборки из того же реестра статей, что и роуты,
// поэтому не может разойтись с содержимым сайта.
// Неизвестные URL (fallback на index.html в nginx) в него не попадают никогда.
export default function generateSitemap(): Plugin {
  return {
    name: 'generate-sitemap',
    apply: 'build',
    generateBundle() {
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        entry('/', '2026-03-27', 'weekly', '1.0'),
        entry('/info', '2026-03-27', 'monthly', '0.5'),
        // черновики (draft: true) в sitemap не попадают — их нельзя отдавать поисковикам до вычитки
        ...ARTICLES.filter((a) => !a.draft).map((a) =>
          entry(`/blog/${a.slug}`, a.updated ?? a.date, 'monthly', '0.8'),
        ),
        entry('/privacy-policy', '2026-03-27', 'yearly', '0.3'),
        entry('/user-agreement', '2026-03-27', 'yearly', '0.3'),
        '</urlset>',
        '',
      ].join('\n');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
    },
  };
}
