import { useInView } from '@/hooks/useInView';
import { useScrollGoal } from '@/hooks/useScrollGoal';
import aboutPhoto from '@/assets/about-photo.jpg';

const aboutItems = [
  {
    title: 'Психолог-консультант',
    text: 'Я владею эффективными инструментами для быстрого решения запросов своих клиентов-учеников. Это и гипнотерапия с возрастным регрессом, и эмоционально-образная терапия, и экспозиционная терапия, и техники НЛП. С их помощью решаются почти любые запросы по принципу «результат после каждой сессии».',
  },
  {
    title: 'Тренер, наставник',
    text: 'Я провожу тренинги для мужчин управлению женским удовольствием. И я готовлю других помогающих специалистов: обучаю их техникам терапии, продажам, маркетингу.',
  },
  {
    title: 'Маркетолог, предприниматель',
    text: '5 лет опыта управления маркетинговым агентством. Партнёрские программы с ВКонтакте и Яндекс, глубокая экспертиза в работе с трафиком.',
  },
  {
    title: 'Музыкант, артист',
    text: 'Я увлекаюсь музыкой, играю на множестве инструментов,',
    link: { text: 'выступаю с группой и классно пою', url: 'https://t.me/shumkinsing' },
  },
  {
    title: 'Кейсы клиентов',
    text: 'Побеждённые фобии и страхи, ушедшие кожные высыпания, новые отношения, реализация мечт и так далее. Подробнее смотрите в',
    link: { text: 'канале отзывов о консультациях', url: 'https://t.me/shumkinreviews' },
  },
];

export function AboutSection() {
  const { ref, isInView } = useInView();
  useScrollGoal('about', ref);

  return (
    <section id="about" className="py-10 md:py-12 lg:py-16" ref={ref}>
      <div className="container-narrow">
        {/* Title with red underline */}
        <div
          className={`mb-10 md:mb-12 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Антон Шумкин
          </h2>
          <div className="w-16 h-1 bg-primary mt-2 mb-2" />
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Обо мне
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Photo with red accent */}
          <div
            className={`relative transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative">
              <img
                src={aboutPhoto}
                alt="Антон Шумкин"
                className="w-full aspect-[3/4] object-cover rounded-lg"
              />
              {/* Red accent bar at bottom */}
              <div className="absolute -bottom-4 left-1/4 right-0 h-12 bg-primary rounded-lg -z-10" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            {aboutItems.map((item, index) => (
              <div key={item.title} className="space-y-2">
                <h3 className="font-display text-lg md:text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-foreground leading-relaxed">
                  {item.link ? (
                    <>
                      {item.text}{' '}
                      <a
                        href={item.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {item.link.text}
                      </a>
                      .
                    </>
                  ) : (
                    item.text
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
