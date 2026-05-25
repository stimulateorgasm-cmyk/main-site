import { useInView } from '@/hooks/useInView';
import { Check, X } from 'lucide-react';

const dontWorkWithItems = [
  'Я не работаю с психически больными людьми и не занимаюсь психиатрическим лечением. Решение же о работе с каждым конкретным клиентом я принимаю только после диагностики и тем, кто не подходит, рекомендую проверенных профильных специалистов.',
  'Ученики, занимающие позицию жертвы, не готовые к изменениям, желающие скинуть ответственность за свою жизнь, ждущие моментального волшебного эффекта сразу и без приложения усилий.',
];

export function TargetAudienceSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-10 md:py-12 lg:py-16 bg-background" ref={ref}>
      <div className="container-narrow">
        {/* С кем я работаю */}
        <div
          className={`bg-card rounded-2xl p-8 md:p-12 mb-8 shadow-sm border-2 border-foreground/20 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Left side - Title */}
            <div className="flex items-start">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                С кем
                <span className="inline-flex items-center ml-2 -translate-y-1">
                  <span className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={3} />
                  </span>
                </span>
                <br />я работаю
              </h2>
            </div>

            {/* Right side - Content */}
            <div>
              {/* Target audience label */}
              <p className="text-muted-foreground text-center mb-4">Успешные мужчины и девушки</p>
              
              {/* Tree diagram */}
              <div className="relative mb-8">
                {/* Connecting lines - triangular branching */}
                <svg className="w-full h-16" viewBox="0 0 320 64" preserveAspectRatio="xMidYMid meet">
                  {/* Left diagonal line */}
                  <line 
                    x1="160" y1="0" 
                    x2="48" y2="48" 
                    stroke="#EF4444" 
                    strokeWidth="2"
                  />
                  {/* Center vertical line */}
                  <line 
                    x1="160" y1="0" 
                    x2="160" y2="48" 
                    stroke="#EF4444" 
                    strokeWidth="2"
                  />
                  {/* Right diagonal line */}
                  <line 
                    x1="160" y1="0" 
                    x2="272" y2="48" 
                    stroke="#EF4444" 
                    strokeWidth="2"
                  />
                </svg>
                
                {/* Categories */}
                <div className="flex justify-between items-start px-4 md:px-0">
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mb-3">
                      <Check className="w-5 h-5 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-sm md:text-base font-medium text-center">Бизнесмены</span>
                  </div>
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mb-3">
                      <Check className="w-5 h-5 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-sm md:text-base font-medium text-center">Топ-менеджеры</span>
                  </div>
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mb-3">
                      <Check className="w-5 h-5 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-sm md:text-base font-medium text-center">Топ-эксперты</span>
                  </div>
                </div>
              </div>

              {/* Most frequent requests */}
              <div className="text-center">
                <p className="font-semibold mb-3">Самые частые запросы:</p>
                <p className="text-muted-foreground leading-relaxed">
                  решение проблем в области секса и отношений, повышение уверенности в общении с противоположным полом, уровня и качества жизни, поиск смыслов и увеличение уровня счастья, повышение уровня энергии, устранение прокрастинации и внутренних конфликтов
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* С кем я не работаю */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left side - Title */}
            <div className="flex items-start">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                С кем
                <span className="inline-flex items-center ml-2 -translate-y-1">
                  <span className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-foreground flex items-center justify-center">
                    <X className="w-5 h-5 md:w-6 md:h-6 text-background" strokeWidth={2} />
                  </span>
                </span>
                <br />я не работаю
              </h2>
            </div>

            {/* Right side - Cards */}
            <div className="space-y-4">
              {dontWorkWithItems.map((item, index) => (
                <div 
                  key={index}
                  className="bg-muted rounded-xl p-6 flex gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center flex-shrink-0 mt-1">
                    <X className="w-4 h-4 text-background" strokeWidth={2} />
                  </div>
                  <p className="text-foreground leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
