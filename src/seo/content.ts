// Тексты статей: src/seo/content/<slug>.md инлайнятся в бандл при сборке (Vite import.meta.glob).
// eager: true — тексты доступны синхронно и при prerender, и в браузере.
// ВАЖНО: не использовать React 19 API `use()` — проект на React 18.3, в браузере это роняет гидратацию.
const files = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>;

export const articleBodies: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([file, raw]) => [file.replace(/^\.\/content\//, '').replace(/\.md$/, ''), raw]),
);

export function loadArticleBodies(): Record<string, string> {
  return articleBodies;
}
