import { useInView } from '@/hooks/useInView';
import { 
  HeartHandshake, 
  Shield, 
  TrendingUp, 
  Compass, 
  Zap, 
  Unlock,
  type LucideIcon 
} from 'lucide-react';

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

const services: Service[] = [
  {
    title: 'Уверенность',
    description: 'Самооценка, границы, внутренняя сила',
    icon: Shield,
  },
  {
    title: 'Секс и отношения',
    description: 'Близость, доверие, коммуникация в паре',
    icon: HeartHandshake,
  },
  {
    title: 'Уровень жизни',
    description: 'Карьера, финансы, реализация потенциала',
    icon: TrendingUp,
  },
  {
    title: 'Смысл жизни',
    description: 'Предназначение, ценности, цели, жизненная стратегия',
    icon: Compass,
  },
  {
    title: 'Энергия',
    description: 'Мотивация, ресурсное состояние, баланс',
    icon: Zap,
  },
  {
    title: 'Порядок в действиях',
    description: 'Решение внутренних конфликтов, свобода от блоков и сопротивлений',
    icon: Unlock,
  },
];

export function ServicesSection() {
  const { ref, isInView } = useInView();

  return (
    <section id="services" className="section-padding bg-card" ref={ref}>
      <div className="container-narrow">
        {/* Header with red line */}
        <div className="flex items-start gap-8 mb-12 md:mb-16">
          <div className="red-line mt-4 hidden md:block" />
          <div>
            <h2
              className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Что вы получаете?
            </h2>
            <p
              className={`text-muted-foreground text-lg transition-all duration-700 delay-100 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Типичные запросы, которые разрешают мои клиенты
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-500 cursor-default ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 80 + 200}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{service.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
