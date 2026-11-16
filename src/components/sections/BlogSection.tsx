import { useInView } from '@/hooks/useInView';
import { YouTubeFacade } from '@/components/YouTubeFacade';
import { useVcRuArticles } from '@/hooks/useVcRuArticles';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ARTICLES, articlePath } from '@/seo/articles';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselPrevious, 
  CarouselNext 
} from '@/components/ui/carousel';
import { Send, Youtube, FileText } from 'lucide-react';
import { reachGoal } from '@/lib/ym';

const videos = [
  { 
    id: 1, 
    embedId: 'pLiu5E8fAvI', 
    title: 'Как работает подсознание: гипноз, провалы в памяти и страхи из детства'
  },
  { 
    id: 2, 
    embedId: 'zaV_2xAiOvI', 
    title: 'Убрал страх подходов и встретил девушку, уже 1 год счастливых отношений'
  },
  { 
    id: 3, 
    embedId: 'zcKztJ_J3eQ', 
    title: 'Страх публичных выступлений: Медитация-практика на обретение целостности'
  },
  { 
    id: 4, 
    embedId: 'Ev-hcMOYzfY', 
    title: '"Целевой образ жизни" на практике: отзыв Андрея о работе с Антоном'
  },
];

function ArticleSkeleton() {
  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <Skeleton className="aspect-video w-full" />
      <div className="p-4">
        <Skeleton className="h-5 w-16 mb-3" />
        <Skeleton className="h-5 w-full mb-2" />
        <Skeleton className="h-5 w-3/4 mb-3" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  );
}

export function BlogSection() {
  const { ref, isInView } = useInView();
  const { articles, isLoading } = useVcRuArticles();

  const siteArticles = ARTICLES.filter((a) => !a.draft);

  return (
    <section id="blog" className="py-10 md:py-12 lg:py-16" ref={ref}>
      <div className="container-narrow">
        <div
          className={`mb-12 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Блог</h2>
          <p className="text-muted-foreground text-lg">
            Просто о психологии, медитации, кейсы, жизнь
          </p>
        </div>

        {/* Videos section */}
        <div
          className={`mb-12 transition-all duration-700 delay-100 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="font-display text-2xl font-semibold mb-6">Видео: медитации, эфиры</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {videos.map((video) => (
              <div key={video.id}>
                <div className="aspect-video rounded-xl overflow-hidden mb-3">
                  <YouTubeFacade videoId={video.embedId} title={video.title} />
                </div>
                <p className="text-foreground font-medium text-sm line-clamp-2">
                  {video.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Subscribe cards */}
        <div
          className={`grid md:grid-cols-2 gap-6 mb-12 transition-all duration-700 delay-200 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Telegram card */}
          <div className="bg-background border border-border rounded-2xl p-6 md:p-8 text-center">
            <h4 className="font-display text-lg md:text-xl font-semibold mb-6">
              Мой блог в Telegram
            </h4>
            <a 
              href="https://t.me/stateofshumkin" 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={() => reachGoal('click_blog_telegram')}
              className="flex items-center justify-center gap-3 w-full bg-[#2AABEE] hover:bg-[#229ED9] text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-[1.02]"
            >
              Подписаться
              <Send className="w-5 h-5" />
            </a>
          </div>
          
          {/* YouTube card */}
          <div className="bg-background border border-border rounded-2xl p-6 md:p-8 text-center">
            <h4 className="font-display text-lg md:text-xl font-semibold mb-6">
              Мой YouTube-канал
            </h4>
            <a 
              href="https://www.youtube.com/@stateofshumkin" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-[1.02]"
            >
              Подписаться
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Articles from VC.ru */}
        <div
          className={`transition-all duration-700 delay-300 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="font-display text-2xl font-semibold mb-6">Статьи на VC.ru</h3>
          
          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <ArticleSkeleton key={index} />
              ))}
            </div>
          ) : (
            <Carousel
              opts={{
                align: 'start',
                loop: false,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {articles.map((article) => (
                  <CarouselItem 
                    key={article.id} 
                    className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4"
                  >
                    <a 
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-background border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors block h-full"
                    >
                      {/* Превью-картинка */}
                      <div className="aspect-video bg-muted overflow-hidden">
                        {article.coverUrl ? (
                          <img 
                            src={article.coverUrl} 
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                              (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5"><span class="text-4xl font-display font-bold text-primary/20">VC</span></div>';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                            <span className="text-4xl font-display font-bold text-primary/20">VC</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Контент */}
                      <div className="p-4">
                        <Badge variant="secondary" className="mb-3 text-xs">
                          VC.ru
                        </Badge>
                        <h4 className="font-display font-semibold group-hover:text-primary transition-colors line-clamp-2">
                          {article.title}
                        </h4>
                      </div>
                    </a>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 md:-left-6" />
              <CarouselNext className="-right-4 md:-right-6" />
            </Carousel>
          )}
        </div>

        {/* Articles on this site */}
        {siteArticles.length > 0 && (
          <div
            className={`pt-12 transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="font-display text-2xl font-semibold mb-6">Статьи на сайте</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {siteArticles.map((a) => (
                <a
                  key={a.slug}
                  href={articlePath(a.slug)}
                  className="group bg-background border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors block h-full"
                >
                  <div className="aspect-video bg-muted overflow-hidden">
                    {a.cover ? (
                      <img
                        src={a.cover}
                        alt={a.coverAlt ?? a.excerpt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                        <FileText className="w-8 h-8 text-primary/20" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <Badge variant="secondary" className="mb-3 text-xs">
                      strah.fun
                    </Badge>
                    <h4 className="font-display font-semibold group-hover:text-primary transition-colors line-clamp-2">
                      {a.excerpt}
                    </h4>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
