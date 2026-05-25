import { useInView } from '@/hooks/useInView';
import { 
  Mic, 
  Hourglass,
  type LucideIcon
} from 'lucide-react';
// Импорт оригинальных SVG иконок с сайта strah.fun (исправленный маппинг)
import iconSelfEsteem from '@/assets/icons/icon-self-esteem.svg';
import iconMaleConfidence from '@/assets/icons/icon-male-confidence.svg';
import iconFemaleEnergy from '@/assets/icons/icon-female-energy.svg';
import iconSkinIssues from '@/assets/icons/icon-skin-issues.svg';
import iconPhobias from '@/assets/icons/icon-phobias.svg';
import iconRelationships from '@/assets/icons/icon-relationships.svg';
import iconBatteryLow from '@/assets/icons/icon-battery-low.svg';
import iconBodyScale from '@/assets/icons/icon-body-scale.svg';

type WorkItem = {
  title: string;
  icon?: LucideIcon;
  customIcon?: string;
  preserveColors?: boolean;
};

const workItems: WorkItem[] = [
  // 1. Эмоциональное выгорание (первая)
  {
    title: 'Эмоциональное выгорание',
    customIcon: iconBatteryLow,
    preserveColors: true,
  },
  // 2. Расставание, развод (вторая)
  {
    title: 'Расставание, развод',
    customIcon: iconRelationships,
  },
  // 3. Женская энергия (третья)
  {
    title: 'Женская энергия',
    customIcon: iconFemaleEnergy,
  },
  // 4. Мужская уверенность (четвертая)
  {
    title: 'Мужская уверенность',
    customIcon: iconMaleConfidence,
  },
  // 5+ Остальные
  {
    title: 'Нестабильная самооценка',
    customIcon: iconSelfEsteem,
  },
  {
    title: 'Публичные выступления',
    icon: Mic,
  },
  {
    title: 'Фобии',
    customIcon: iconPhobias,
  },
  {
    title: 'Пищевое поведение',
    customIcon: iconBodyScale,
  },
  {
    title: 'Прокрастинация',
    icon: Hourglass,
  },
];

export function WorkWithSection() {
  const { ref, isInView } = useInView();

  return (
    <section id="work-with" className="section-padding section-dark" ref={ref}>
      <div className="container-narrow">
        {/* Header with red line */}
        <div className="flex items-start gap-8 mb-12 md:mb-16">
          <div className="red-line mt-4 hidden md:block" />
          <div>
            <h2
              className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              С чем я работаю?
            </h2>
            <p
              className={`text-white/70 text-lg transition-all duration-700 delay-100 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Типичные проблемы, с которыми ко мне обращаются
            </p>
          </div>
        </div>

        {/* Grid of cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {workItems.map((item, index) => {
            return (
              <div
                key={item.title}
                className={`group card-dark rounded-xl p-8 md:p-10 flex flex-col items-center justify-center text-center transition-all duration-500 cursor-default hover:bg-primary/20 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 60 + 100}ms` }}
              >
                <div className="mb-6">
                  {item.customIcon ? (
                    <img 
                      src={item.customIcon} 
                      alt={item.title}
                      className={`w-12 h-12 md:w-14 md:h-14 object-contain transition-all duration-300 ${
                        item.preserveColors 
                          ? '' 
                          : 'filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0'
                      }`}
                    />
                  ) : item.icon ? (
                    <item.icon 
                      className="w-12 h-12 md:w-14 md:h-14 text-white group-hover:text-primary transition-colors"
                      strokeWidth={1.5} 
                    />
                  ) : null}
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-white group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
