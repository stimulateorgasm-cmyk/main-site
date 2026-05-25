import { Button } from '@/components/ui/button';
import { CalendarPlus } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import { reachGoal } from '@/lib/ym';

export function CtaSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-4 md:py-6 section-dark" ref={ref}>
      <div className="container-narrow">
        <div
          className={`text-center transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
            Запишись на диагностику, чтобы стать уверенным в себе и прожить яркую, эмоциональную, 
            наполненную приятными ощущениями жизнь
          </p>
          
          <Button size="lg" className="group" asChild>
            <a href="#diagnostic" onClick={() => reachGoal('click_cta_appointment')}>
              <CalendarPlus className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Записаться на прием
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
