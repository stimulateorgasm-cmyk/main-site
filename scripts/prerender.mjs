// Prerender SEO-страниц: рендерит App в Node (renderToString) и сохраняет готовый HTML
// в dist/ для каждого URL. Запускается после vite build + SSR-сборки (см. package.json).
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { ARTICLES, articlePath } from '../src/seo/articles.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const importModule = (file) => import(pathToFileURL(path.join(root, 'dist-ssr', file)).href);

const { render, articleHeadHtml } = await importModule('entry-server.js');
const MARKER_START = '<!--seo:default:start-->';
const MARKER_END = '<!--seo:default:end-->';

const URLS = ['/', '/info', '/privacy-policy', '/user-agreement', ...ARTICLES.map((a) => articlePath(a.slug))];

// /blog/<slug>/ → /blog/<slug>/index.html — URL со слешем в конце работают на превью и в nginx без редиректа
const outputFile = (url) => (url === '/' ? 'index.html' : path.join(url.replace(/^\//, ''), 'index.html'));

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

async function buildHtml(url) {
  const html = template.replace('<div id="root"></div>', `<div id="root">${await render(url)}</div>`);
  const article = ARTICLES.find((a) => articlePath(a.slug) === url);
  if (!article) return html;

  // На статье SEO главной (canonical, title, description, OG, JSON-LD ProfessionalService) заменяется
  // на SEO статьи, чтобы теги не дублировались. Метрика и preload'ы остаются — они вне маркеров.
  const start = html.indexOf(MARKER_START);
  const end = html.indexOf(MARKER_END);
  if (start === -1 || end === -1) throw new Error('index.html: не найдены маркеры seo:default');
  return html.slice(0, start) + articleHeadHtml(article) + html.slice(end + MARKER_END.length);
}

for (const url of URLS) {
  const file = path.join(distDir, outputFile(url));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, await buildHtml(url));
  console.log(`[prerender] ${url} → ${path.relative(distDir, file)}`);
}

// SSR-бандл держит открытые handle (react-markdown и пр.) — без явного выхода процесс висит
process.exit(0);
