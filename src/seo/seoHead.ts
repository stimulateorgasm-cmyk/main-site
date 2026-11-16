import { useEffect } from 'react';
import { AUTHOR, SITE_URL, articleUrl, type ArticleMeta } from './articles';

// Маркеры SEO-блока статьи (scripts/prerender.mjs подставляет его вместо блока seo:default из index.html)
const HEAD_START = '<!--seo:start-->';
const HEAD_END = '<!--seo:end-->';

const OG_IMAGE = `${SITE_URL}/favicon.png`;

const escapeText = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const escapeAttr = (s: string) => escapeText(s).replace(/"/g, '&quot;');

// Сигнатуры тегов совпадают с дефолтными тегами index.html и с селекторами в removeSeoHead,
// поэтому на клиенте один и тот же код находит и серверные, и дефолтные теги.
function headTags(a: ArticleMeta): string[] {
  const url = articleUrl(a.slug);
  const meta = (attr: 'name' | 'property', key: string, value: string) =>
    `<meta ${attr}="${key}" content="${escapeAttr(value)}">`;
  return [
    `<title>${escapeText(a.title)}</title>`,
    meta('name', 'description', a.description),
    `<link rel="canonical" href="${escapeAttr(url)}">`,
    meta('name', 'author', AUTHOR.name),
    meta('property', 'og:type', 'article'),
    meta('property', 'og:site_name', 'Психолог Антон Шумкин'),
    meta('property', 'og:locale', 'ru_RU'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', a.title),
    meta('property', 'og:description', a.description),
    meta('property', 'og:image', a.cover ? `${SITE_URL}${a.cover}` : OG_IMAGE),
    meta('property', 'article:published_time', a.date),
    meta('property', 'article:modified_time', a.updated ?? a.date),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', a.title),
    meta('name', 'twitter:description', a.description),
    meta('name', 'twitter:image', a.cover ? `${SITE_URL}${a.cover}` : OG_IMAGE),
    // Черновик: не индексировать, но ссылки не закрывать (нужно Антону для вычитки по прямой ссылке)
    ...(a.draft ? [meta('name', 'robots', 'noindex, follow')] : []),
  ];
}

export function articleHeadHtml(a: ArticleMeta): string {
  const jsonld = `<script type="application/ld+json" data-seo>\n${JSON.stringify(articleJsonLd(a))}\n</script>`;
  return [HEAD_START, ...headTags(a), jsonld, HEAD_END].join('\n    ');
}

export function articleJsonLd(a: ArticleMeta) {
  const url = articleUrl(a.slug);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: a.h1,
        description: a.description,
        datePublished: a.date,
        dateModified: a.updated ?? a.date,
        inLanguage: 'ru-RU',
        author: { '@type': 'Person', name: AUTHOR.name, jobTitle: AUTHOR.jobTitle, url: AUTHOR.url },
        publisher: {
          '@type': 'Organization',
          name: 'Психолог Антон Шумкин',
          url: SITE_URL,
          logo: { '@type': 'ImageObject', url: OG_IMAGE },
        },
        image: [a.cover ? `${SITE_URL}${a.cover}` : OG_IMAGE],
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      },
      {
        '@type': 'FAQPage',
        mainEntity: a.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}

function removeSeoHead() {
  document.head
    .querySelectorAll(
      [
        'title',
        'meta[name="description"]',
        'link[rel="canonical"]',
        'meta[name="author"]',
        'meta[name="robots"]',
        'meta[property^="og:"]',
        'meta[property^="article:"]',
        'meta[name^="twitter:"]',
        'script[data-seo]',
      ].join(','),
    )
    .forEach((el) => el.remove());
}

// На клиенте: заменяет head статьи. При первой загрузке (HTML пришёл с сервера) —
// снимаем ровно те же теги и ставим их заново; при SPA-навигации — подменяем с главной.
export function useSeoHead(a: ArticleMeta) {
  useEffect(() => {
    removeSeoHead();
    const template = document.createElement('template');
    template.innerHTML = articleHeadHtml(a);
    // через template <script> встаёт неисполненным — переносим в head как есть
    document.head.append(template.content);
    return () => {
      document.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove());
    };
  }, [a]);
}
