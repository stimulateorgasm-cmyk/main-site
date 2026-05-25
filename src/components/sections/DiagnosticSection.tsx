import { useInView } from '@/hooks/useInView';
import { useScrollGoal } from '@/hooks/useScrollGoal';
import { Button } from '@/components/ui/button';
import { MessageCircle, Video } from 'lucide-react';
import { reachGoal } from '@/lib/ym';

export function DiagnosticSection() {
  const { ref, isInView } = useInView();
  useScrollGoal('diagnostic', ref);

  const handleTelegramClick = () => {
    reachGoal('click_telegram');
    window.open('https://t.me/ahilleon', '_blank');
  };

  return (
    <section id="diagnostic" className="py-10 md:py-12 lg:py-16" ref={ref}>
      <div className="container max-w-[1200px] mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left side - Video card */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="bg-secondary rounded-2xl p-8 lg:p-10">
              {/* Text with red accent line */}
              <div className="flex gap-4 mb-6">
                <div className="w-1 bg-primary rounded-full flex-shrink-0" />
                <p className="font-display text-lg md:text-xl font-medium text-foreground leading-relaxed">
                  Читать здорово, но лучше посмотреть подробное видео про диагностическую сессию
                </p>
              </div>
              
              {/* Video placeholder */}
              <div className="aspect-video rounded-xl overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/GYDAMcwz08c"
                  title="Про диагностики"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
              Диагностическая сессия
            </h2>
            
            {/* Описание */}
            <div className="mb-6">
              <h3 className="font-display text-lg font-semibold mb-3">Описание</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Решение о начале сотрудничества мы принимаем совместно после знакомства и диагностической сессии, на которой формируется четкий запрос, анализируются корни проблемы и составляется план её решения.
                </p>
                <p>
                  После диагностики становится ясно, смогу ли я вам помочь и будет ли сотрудничество конструктивным и взаимно приятным.
                </p>
                <p>
                  Ещё после диагностики часто происходят позитивные изменения и улучшение внутреннего состояния, но целью это не является. Воспринимайте это скорее как приятный бонус, если так произойдет.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-2 mb-6">
              <p className="text-foreground">
                <span className="text-muted-foreground">Длительность:</span>{' '}
                <span className="font-display text-2xl md:text-3xl font-bold">1,5 часа</span>
              </p>
              <p className="text-foreground">
                <span className="text-muted-foreground">Стоимость:</span>{' '}
                <span className="font-display text-2xl md:text-3xl font-bold">20 000 рублей</span>
              </p>
            </div>

            {/* Результат */}
            <div className="mb-8">
              <h3 className="font-display text-lg font-semibold mb-3">Результат</h3>
              <p className="text-muted-foreground leading-relaxed">
                Письменный отчёт по итогам диагностики, личные рекомендации, иногда домашнее задание. План и сроки решения запроса, прогноз изменений, необходимый бюджет.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group" onClick={handleTelegramClick}>
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Telegram
              </Button>
              <Button size="lg" variant="outline" disabled className="opacity-50 cursor-not-allowed">
                <Video className="w-5 h-5" />
                Zoom
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
