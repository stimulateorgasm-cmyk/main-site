import { useInView } from '@/hooks/useInView';

const principles = [
  {
    title: 'Принципы',
    text: 'Мой главный принцип — у работы с психологом должен быть конкретный результат с четкими критериями его достижения. И очень важно к этому результату прийти быстро, потому что нет ничего дороже времени. Поэтому я не продаю свои консультации: я предлагаю решение конкретного запроса в максимально короткий срок.',
  },
  {
    title: 'Ценности',
    text: 'Мои ключевые ценности: эмоциональная свобода, постоянное развитие, честность, ответственность, признание и благодарность от людей. Я не даю нереальных обещаний. Я не затягиваю время работы. Я предлагаю поработать, если вижу, что это действительно поможет.',
  },
  {
    title: 'Миссия',
    text: 'Я помогаю другим людям убирать страдания и прокачивать удовольствие: повышаю качество их времени. Благодаря этому они живут более осмысленно и счастливо, наполняют свой мир приятными эмоциями и впечатлениями, и совсем чуть-чуть грустят, боятся и обижаются. Огромная моя радость — наблюдать, как улучшается жизнь моих благодарных учеников и разделять с ними счастливые эмоциональные моменты.',
  },
];

export function PrinciplesSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-10 md:py-12 lg:py-16" ref={ref}>
      <div className="container-narrow">
        <div className="space-y-0">
          {principles.map((item, index) => (
            <div
              key={item.title}
              className={`grid md:grid-cols-3 gap-6 md:gap-12 py-10 ${
                index !== principles.length - 1 ? 'border-b-2 border-primary' : ''
              } transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground tracking-tight uppercase">
                {item.title}
              </h3>
              <p className="md:col-span-2 text-foreground text-base md:text-lg leading-[1.7] font-normal">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
