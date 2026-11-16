import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import NotFound from '@/pages/NotFound';
import { reachGoal } from '@/lib/ym';
import { ARTICLES, getArticle, articlePath, type ArticleMeta, type Test } from './articles';
import { useSeoHead } from './seoHead';
import { articleBodies } from './content';

// CTA на свой тест — блок в стиле карточек сайта, проверяется на кликабельность
function TestCta({ test }: { test: Test }) {
  const hasSecond = Boolean(test.url2 && test.name2);
  return (
    <section className="my-12 rounded-2xl bg-secondary p-6 md:p-10 text-center">
      <p className="text-lg md:text-xl font-semibold mb-3">{test.name}</p>
      <p className="text-foreground/80 mb-6 max-w-xl mx-auto leading-relaxed">{test.description}</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={test.url}
          target="_blank"
          rel="noopener"
          onClick={() => reachGoal('article_cta_test')}
          className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {hasSecond ? 'Пройти тест (для женщин)' : 'Пройти тест бесплатно'}
        </a>
        {hasSecond && (
          <a
            href={test.url2}
            target="_blank"
            rel="noopener"
            onClick={() => reachGoal('article_cta_test')}
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Пройти тест ({test.name2})
          </a>
        )}
      </div>
    </section>
  );
}

function RelatedArticles({ current }: { current: ArticleMeta }) {
  // черновики не показываем в перелинковке — они ещё не опубликованы
  const related = ARTICLES.filter((a) => a.slug !== current.slug && !a.draft);
  if (related.length === 0) return null;
  return (
    <nav aria-label="Другие статьи" className="mt-16 pt-8 border-t border-border">
      <h2 className="font-display text-xl font-bold mb-4 text-foreground">Читайте также</h2>
      <ul className="space-y-3">
        {related.map((a) => (
          <li key={a.slug}>
            <a href={articlePath(a.slug)} className="text-primary underline hover:text-primary/80">
              {a.h1}
            </a>
            <p className="text-sm text-muted-foreground">{a.description}</p>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Faq({ items }: { items: ArticleMeta['faq'] }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-bold mb-6 text-foreground">Частые вопросы</h2>
      <dl className="space-y-6">
        {items.map((f) => (
          <div key={f.q}>
            <dt className="text-lg font-semibold text-foreground mb-2">{f.q}</dt>
            <dd className="text-foreground/90 leading-relaxed">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// Тексты статей инлайнятся в бандл (eager) — одинаково доступны при prerender и в браузере
const ArticleBody = ({ article }: { article: ArticleMeta }) => {
  const body = articleBodies[article.slug];
  if (body === undefined) throw new Error(`Нет текста статьи: src/seo/content/${article.slug}.md`);
  return <ReactMarkdown>{body}</ReactMarkdown>;
};

export function ArticlePage() {
  const { slug = '' } = useParams();
  const article = getArticle(slug);
  // хук вызывается всегда, до раннего возврата (правила хуков)
  useSeoHead(article ?? ARTICLES[0]);

  if (!article) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container max-w-[800px] mx-auto px-4 pt-28 pb-20 md:pt-32">
        <div className="w-12 h-1 bg-primary mb-6"></div>
        <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
          {article.h1}
        </h1>
        {article.cover && (
          <img
            src={article.cover}
            alt={article.coverAlt ?? article.h1}
            className="w-full rounded-2xl mb-8 object-cover"
            width={1200}
            height={675}
            loading="eager"
          />
        )}
        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
          Автор: Антон Шумкин ·{' '}
          <time dateTime={article.date}>
            {new Date(article.date).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
        </p>

        {/* markdown из репозитория: HTML в нём не исполняется (react-markdown по умолчанию отбрасывает raw HTML) */}
        <div className="max-w-none text-foreground/90 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-foreground [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-foreground [&_p]:mb-4 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:space-y-2 [&_li]:leading-relaxed [&_strong]:text-foreground [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-6 [&_a]:underline [&_a]:text-primary [&_img]:my-8 [&_img]:w-full [&_img]:rounded-xl [&_img]:h-auto [&_figure]:my-8 [&_figcaption]:text-sm [&_figcaption]:text-muted-foreground [&_figcaption]:text-center [&_figcaption]:mt-2">
          <ArticleBody article={article} />
        </div>

        <Faq items={article.faq} />

        {/* CTA на свой тест по теме */}
        <TestCta test={article.test} />

        <RelatedArticles current={article} />
      </main>

      <Footer />
    </div>
  );
}
