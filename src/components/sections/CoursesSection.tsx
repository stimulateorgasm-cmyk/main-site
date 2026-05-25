import { useInView } from '@/hooks/useInView';
import { WPPage } from '@/config/wordpress';
import { reachGoal } from '@/lib/ym';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Clock, ListChecks, Sparkles } from 'lucide-react';

interface CoursesSectionProps {
  courses: WPPage[];
}

export function CoursesSection({ courses }: CoursesSectionProps) {
  // courses from WordPress — available for dynamic course listing
  const { ref, isInView } = useInView();

  return (
    <section id="courses" className="py-10 md:py-12 lg:py-16 bg-card" ref={ref}>
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <h2
            className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`
            }>
            
            Тесты и проекты
          </h2>
          <p
            className={`text-muted-foreground text-lg transition-all duration-700 delay-100 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`
            }>
            
            Готовые программы для самостоятельного прохождения
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Women's test card */}
          <div
            className={`group relative rounded-2xl p-8 overflow-hidden transition-all duration-500 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`
            }
            style={{
              transitionDelay: '200ms',
              background: 'linear-gradient(135deg, #7c5caa, #CD637C, #E04569)'
            }}>

            <div className="absolute inset-0 bg-black/30 rounded-2xl" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-white" />
                  <span className="text-sm font-medium text-white">Новое</span>
                </div>
                <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                  Бесплатно
                </Badge>
              </div>

              <h3 className="font-display text-xl font-semibold mb-1 text-white">
                Что мешает девушке наслаждаться?
              </h3>
              <p className="text-white/90 font-medium mb-4">
                Женский тест Шумкина и проекта deeps
              </p>
              <p className="text-white/70 mb-5">
                Узнай, какие скрытые блоки мешают тебе расслабляться и получать неограниченное удовольствие от секса и отношений
              </p>

              <div className="flex flex-wrap gap-3 mt-auto mb-6 text-sm text-white/80">
                <span className="flex items-center gap-1.5">
                  <ListChecks className="w-4 h-4" />
                  25 вопросов
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  5 минут
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Результат сразу
                </span>
              </div>

              <Button size="sm" className="group/btn" asChild>
                <a
                  href="https://t.me/shumkinfemtestbot/test?startapp=strahfun"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => reachGoal('click_course_test')}>

                  Пройти тест в Telegram
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </div>

          {/* Men's test card */}
          <div
            className={`group relative rounded-2xl p-8 overflow-hidden transition-all duration-500 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`
            }
            style={{
              transitionDelay: '300ms',
              background: 'linear-gradient(135deg, #1a73e8, #0891b2)'
            }}>

            <div className="absolute inset-0 bg-black/30 rounded-2xl" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-white" />
                  <span className="text-sm font-medium text-white">Новое</span>
                </div>
                <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                  Бесплатно
                </Badge>
              </div>

              <h3 className="font-display text-xl font-semibold mb-1 text-white">
                Насколько ты мужчина?
              </h3>
              <p className="text-white/90 font-medium mb-4">
                Мужской тест
              </p>
              <p className="text-white/70 mb-5">
                Проверь свою маскулинность, уверенность и внутреннюю силу — узнай, насколько ты соответствуешь своему потенциалу
              </p>

              <div className="flex flex-wrap gap-3 mt-auto mb-6 text-sm text-white/80">
                <span className="flex items-center gap-1.5">
                  <ListChecks className="w-4 h-4" />
                  5 вопросов
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  2 минуты
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Результат сразу
                </span>
              </div>

              <Button size="sm" className="group/btn" asChild>
                <a
                  href="https://t.me/test4menbot/test?startapp=strahfun"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => reachGoal('click_course_mens_test')}>

                  Пройти тест в Telegram
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>);

}