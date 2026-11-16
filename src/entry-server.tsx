import { renderToString } from 'react-dom/server';
import { AppServer } from './App';
import { articleHeadHtml } from './seo/seoHead';

// Вызывается из scripts/prerender.mjs (Node): синхронный рендер по URL
export { articleHeadHtml };
export function render(url: string): string {
  return renderToString(<AppServer location={url} />);
}
