import { useInView } from '@/hooks/useInView';
import { Video, Send, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FormatSection() {
  const { ref, isInView } = useInView();

  return (
    <section id="format" className="py-10 md:py-12 lg:py-16" ref={ref}>
      <div className="container-narrow">
        <h2
          className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-10 md:mb-12 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Есть единственный способ войти ко мне в личную работу:
        </h2>

        {/* Main format card */}
        <div
          className={`border-2 border-border rounded-2xl p-8 md:p-12 mb-10 md:mb-12 transition-all duration-700 delay-100 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8">
            Диагностическая сессия
          </h3>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Онлайн-созвон:</span>
              <span className="font-semibold">Zoom/Telegram</span>
              <div className="flex items-center gap-2 ml-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Video className="w-4 h-4 text-primary" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#0088cc]/10 flex items-center justify-center">
                  <Send className="w-4 h-4 text-[#0088cc]" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Длительность:</span>
              <span className="font-semibold">1,5 часа</span>
            </div>
          </div>
        </div>

        {/* Why one format */}
        <div
          className={`max-w-3xl transition-all duration-700 delay-200 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="font-display text-xl md:text-2xl font-bold mb-4 md:mb-6">
            Почему так?
          </h3>

          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Я не продаю свои психологические сессии, потому что клиентам и ученикам не нужны сессии. 
              Им нужен конкретный результат в понятные сроки. Чтобы понять суть запроса, выявить причины проблемы, 
              определить план и сроки решения, необходимо погрузиться в ситуацию клиента и провести глубинную диагностику.
            </p>
            <p>
              Именно для этого нужна диагностическая сессия. После неё будет понятно, в чём причины, 
              с чем конкретно предстоит работать, сколько займёт решение запроса и каков будет бюджет.
            </p>
          </div>

          <Button className="mt-8 group" size="lg" asChild>
            <a href="#diagnostic">
              <Stethoscope className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Записаться на диагностику
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
