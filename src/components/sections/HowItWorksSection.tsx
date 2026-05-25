import { useInView } from '@/hooks/useInView';
import { Button } from '@/components/ui/button';
import { CalendarCheck } from 'lucide-react';
import { HowItWorksLine } from './HowItWorksLine';
import { useRef, useState, useEffect } from 'react';

// Steps data with all content
const stepsData: Record<number, { title: string; description: string }> = {
  1: {
    title: 'Решиться',
    description: 'Изменения начинаются тогда, когда вы приняли решение что-то менять. Это может быть четкий запрос или пока лишь смутное интуитивное ощущение. Это может быть желание изменить один важный аспект или кардинально перестроить жизнь. Главное - ваше желание и готовность к изменениям.',
  },
  2: {
    title: 'Написать мне',
    description: 'Напишите мне, нажав на кнопку «Записаться на диагностику», расположенную в нескольких местах на этом сайте. Опишите своими словами свой запрос, как понимаете, текстом или голосовым сообщением.',
  },
  3: {
    title: 'Пообщаться',
    description: 'Мы кратко познакомимся и я задам несколько вопросов, чтобы понять, смогу ли я вам помочь с вашим запросом. Обычно мы общаемся в мессенджере. Если мы друг другу понравимся и такой запрос я решаю, мы договоримся о проведении диагностической сессии.',
  },
  4: {
    title: 'Оплатить',
    description: 'После этого вы оплачиваете стоимость диагностической сессии удобным для вас способом, как физическое или юридическое лицо. Мой ассистент поможет вам с этим процессом и соблюдением необходимых формальностей.',
  },
  5: {
    title: 'Выбрать время',
    description: 'После оплаты вы выберете удобный для вас день и время сессии из предложенных моим ассистентом вариантов. На диагностический разбор лучше с запасом заложить 1,5 часа, в течение которых вас никто не потревожит и вам будет удобно.',
  },
  6: {
    title: 'Пройти диагностику',
    description: 'На диагностической сессии мы глубже знакомимся, детально обсуждаем ваш запрос, анализируем причины имеющихся проблем и ограничений, составляем план и бюджет их решения и прогноз ваших будущих изменений. Это конфиденциально. Диагностика часто сама по себе имеет терапевтический эффект, однако основная её цель — составить план решения вашего запроса и договориться о дальнейших действиях.',
  },
  7: {
    title: 'Принять решение',
    description: 'По окончанию сессии вы получаете результаты диагностической сессии, мои рекомендации и индивидуальные условия взаимодействия. Далее вы выбираете: решать запрос со мной, с другим специалистом или самостоятельно. Я могу и не предложить дальнейшее сотрудничество, если пойму что оно не будет конструктивно.',
  },
  8: {
    title: 'Пройти трансформацию',
    description: 'Если решаем ваш запрос вместе, далее вы приходите на сессии, которые я выстраиваю каждому клиенту по индивидуальной программе и расписанию. Выполняете мои рекомендации и задания. Наблюдаете за своими изменениями.',
  },
  9: {
    title: 'Получить результат',
    description: 'Мы тестируем промежуточный результат после каждой сессии. По ходу программы мы регулярно сверяемся с планом и при необходимости корректируем программу. В итоге доходим до нужного результата. Радуемся, подводим итоги, празднуем и решаем, что дальше.',
  },
};

// Grid layout for S-shaped zigzag:
const stepsLayout: Array<{ step: number; position: 'left' | 'right'; row: number }> = [
  { step: 1, position: 'left', row: 1 },
  { step: 2, position: 'right', row: 2 },
  { step: 3, position: 'right', row: 3 },
  { step: 4, position: 'left', row: 4 },
  { step: 5, position: 'left', row: 5 },
  { step: 6, position: 'right', row: 6 },
  { step: 7, position: 'right', row: 7 },
  { step: 8, position: 'left', row: 8 },
  { step: 9, position: 'right', row: 9 },
];

export function HowItWorksSection() {
  const { ref, isInView } = useInView();
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleSteps, setVisibleSteps] = useState(0);

  // Animate line step by step when section comes into view
  useEffect(() => {
    if (isInView) {
      // Show steps one by one, synchronized with step appearance (100ms delay between steps)
      const timers: ReturnType<typeof setTimeout>[] = [];
      for (let i = 1; i <= 9; i++) {
        timers.push(
          setTimeout(() => setVisibleSteps(i), i * 100 + 300) // 300ms initial delay
        );
      }
      return () => timers.forEach(clearTimeout);
    } else {
      setVisibleSteps(0);
    }
  }, [isInView]);
  return (
    <section id="how-it-works" className="py-10 md:py-12 lg:py-16 bg-background overflow-hidden" ref={ref}>
      <div className="container max-w-[1200px] mx-auto px-4">
        <h2
          className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-10 md:mb-12 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Как всё устроено?
        </h2>

        {/* Steps wrapper with SVG background line */}
        <div className="relative" ref={containerRef}>
          {/* SVG S-shaped line - desktop/tablet only */}
          <div className="absolute hidden md:block inset-0 pointer-events-none z-0">
            <HowItWorksLine 
              className="w-full h-full" 
              containerRef={containerRef}
              circleRefs={circleRefs}
              visibleSteps={visibleSteps}
            />
          </div>

          {/* Steps grid - CSS Grid with explicit row/column placement */}
          <div 
            className="relative z-10 hidden md:grid"
            style={{
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: 'repeat(9, auto)',
              gap: '0 64px',
            }}
          >
            {stepsLayout.map((item, index) => {
              const stepData = stepsData[item.step];
              const isLeft = item.position === 'left';

              return (
                <div
                  key={item.step}
                  className={`transition-all duration-700 ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{
                    gridColumn: isLeft ? 1 : 2,
                    gridRow: item.row,
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="pb-16 lg:pb-20 text-left">
                    {/* Number circle */}
                    <div 
                      ref={(el) => { circleRefs.current[index] = el; }}
                      className="w-[72px] h-[72px] lg:w-[80px] lg:h-[80px] rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-[28px] lg:text-[32px] font-bold mb-5"
                      style={{ boxShadow: '0px 0px 30px 0px rgba(254, 49, 49, 0.6)' }}
                    >
                      {item.step}
                    </div>
                    
                    {/* Text block with semi-transparent background */}
                    <div className="bg-background/90 backdrop-blur-sm rounded-lg px-4 py-3 -ml-4 inline-block">
                      {/* Title - 22px, Bold */}
                      <h3 className="font-display text-[20px] lg:text-[22px] font-bold mb-3 text-foreground">
                        {stepData.title}
                      </h3>
                      
                      {/* Description - 20px */}
                      <p className="font-body text-foreground leading-[1.5] text-[18px] lg:text-[20px] max-w-[420px]">
                        {stepData.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile layout - simple vertical list */}
          <div className="md:hidden space-y-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num, index) => {
              const stepData = stepsData[num];
              return (
                <div
                  key={num}
                  className={`transition-all duration-700 ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Number circle */}
                  <div className="w-[60px] h-[60px] rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-[24px] font-bold mb-3"
                    style={{ boxShadow: '0px 0px 30px 0px rgba(254, 49, 49, 0.6)' }}>
                    {num}
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-display text-xl font-bold mb-2 text-foreground">
                    {stepData.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="font-body text-foreground leading-relaxed text-[17px]">
                    {stepData.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-6 md:mt-8 transition-all duration-700 delay-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <Button size="lg" className="group" asChild>
            <a href="#diagnostic">
              <CalendarCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Записаться на сессию
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
