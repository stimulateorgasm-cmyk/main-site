import { useInView } from '@/hooks/useInView';
import { useScrollGoal } from '@/hooks/useScrollGoal';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { reachGoal } from '@/lib/ym';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';
import { useYouTubePlaylist } from '@/hooks/useYouTubePlaylist';
import { Skeleton } from '@/components/ui/skeleton';

export function ReviewsSection() {
  const { ref, isInView } = useInView();
  useScrollGoal('reviews', ref);
  const { videos, loading } = useYouTubePlaylist();

  return (
    <section id="reviews" className="py-10 md:py-12 lg:py-16 bg-secondary/30" ref={ref}>
      <div className="container-wide">
        <h2
          className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-8 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Отзывы
        </h2>

        <div
          className={`transition-all duration-700 delay-200 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="aspect-video rounded-xl" />
              ))}
            </div>
          ) : (
            <Carousel opts={{ align: 'start', loop: true, dragFree: true }} className="w-full">
              <CarouselContent>
                {videos.map((video) => (
                  <CarouselItem key={video.id} className="basis-full sm:basis-1/2">
                    <div className="p-1">
                      <div className="aspect-video rounded-xl overflow-hidden bg-background border border-border shadow-sm">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.id}`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                          loading="lazy"
                        />
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{video.title}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 md:-left-12" />
              <CarouselNext className="-right-4 md:-right-12" />
            </Carousel>
          )}
        </div>

        <div
          className={`mt-8 text-center transition-all duration-700 delay-300 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <Button size="lg" className="group" asChild>
            <a href="https://t.me/shumkinreviews" target="_blank" rel="noopener noreferrer" onClick={() => reachGoal('click_reviews_telegram')}>
              <Send className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Telegram канал с отзывами
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
