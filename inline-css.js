// Пост-билд скрипт: инлайнит CSS во все HTML-страницы в dist/ (главную и prerendered SEO-страницы)
// Браузер получает стили сразу в HTML, не дожидаясь загрузки внешнего файла
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');

function findHtml(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? findHtml(p) : d.name.endsWith('.html') ? [p] : [];
  });
}

// true, если CSS найден и инлайнен
function inlineCss(htmlPath) {
  let html = fs.readFileSync(htmlPath, 'utf-8');

  // Находим ссылку на CSS
  const cssMatch = html.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/);
  if (!cssMatch) return false;

  const cssPath = path.join(distDir, cssMatch[1]);
  if (!fs.existsSync(cssPath)) {
    console.log(`[inline-css] CSS file not found: ${cssPath}`);
    return false;
  }

  const css = fs.readFileSync(cssPath, 'utf-8');

  // Инлайним CSS в <style>, сам файл предзагружаем асинхронно для кеша
  html = html.replace(
    cssMatch[0],
    `<style>${css}</style>\n    <link rel="preload" href="${cssMatch[1]}" as="style" onload="this.onload=null;this.rel='stylesheet'">`
  );

  fs.writeFileSync(htmlPath, html);
  console.log(`[inline-css] ${path.relative(distDir, htmlPath)}: inlined ${css.length} bytes of CSS`);
  return true;
}

const inlined = findHtml(distDir).filter(inlineCss);
if (inlined.length === 0) console.log('[inline-css] No CSS link found — skipping');
