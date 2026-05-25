import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { CtaSection } from '@/components/sections/CtaSection';
import { Link } from 'react-router-dom';

export default function Info() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container max-w-[900px] mx-auto px-4 py-20 md:py-28">
        {/* Red accent line */}
        <div className="w-12 h-1 bg-primary mb-6"></div>
        
        <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-foreground">
          Дополнительная информация
        </h1>

        <div className="space-y-10 text-foreground/90">
          {/* Контактные данные организации */}
          <section>
            <h2 className="font-display text-lg font-bold mb-4 text-foreground">
              Контактные данные организации
            </h2>
            <div className="space-y-1 text-base leading-relaxed">
              <p>Фактический адрес: 350000, Краснодарский край, г. Краснодар, ул. Красная, дом 180, оф. 418.</p>
              <p>Электронная почта: <a href="mailto:info@strah.fun" className="text-foreground hover:text-primary transition-colors">info@strah.fun</a></p>
            </div>
          </section>

          {/* Реквизиты */}
          <section>
            <h3 className="font-display text-base font-bold mb-3 text-foreground">
              Реквизиты:
            </h3>
            <div className="space-y-1 text-base leading-relaxed">
              <p>ИП Шумкин А.А.</p>
              <p>ИНН 235210581034 / ОГРН 317237500201822</p>
              <p>Юридический адрес: 350000, Краснодарский край, г. Краснодар, ул. Красная, дом 180, оф. 418.</p>
            </div>
          </section>

          {/* Описание возврата услуги */}
          <section>
            <h2 className="font-display text-lg font-bold mb-3 text-foreground">
              Описание возврата услуги
            </h2>
            <p className="text-base leading-relaxed">
              При отказе от услуг возврата переведенных средств — нет.
            </p>
          </section>

          {/* Условия доставки товара */}
          <section>
            <h2 className="font-display text-lg font-bold mb-3 text-foreground">
              Условия доставки товара
            </h2>
            <p className="text-base leading-relaxed">
              Консультации по Zoom или лично.
            </p>
          </section>

          {/* Описание сферы деятельности */}
          <section>
            <h2 className="font-display text-lg font-bold text-foreground">
              Описание сферы деятельности
            </h2>
          </section>

          {/* Пользовательское соглашение */}
          <section>
            <Link 
              to="/user-agreement" 
              className="font-display text-lg font-bold text-foreground hover:text-primary transition-colors"
            >
              Пользовательское соглашение
            </Link>
          </section>

          {/* Политика конфиденциальности */}
          <section>
            <Link 
              to="/privacy-policy" 
              className="font-display text-lg font-bold text-foreground hover:text-primary transition-colors"
            >
              Политика конфиденциальности
            </Link>
          </section>
        </div>
      </main>

      <CtaSection />
      <Footer />
    </div>
  );
}
