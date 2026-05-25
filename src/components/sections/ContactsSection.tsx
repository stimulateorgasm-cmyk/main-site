import { useInView } from '@/hooks/useInView';
import { useScrollGoal } from '@/hooks/useScrollGoal';
import { WPPage, stripHtmlTags } from '@/config/wordpress';
import { Mail, MapPin } from 'lucide-react';
import { reachGoal } from '@/lib/ym';

interface ContactsSectionProps {
  infoPage?: WPPage;
}

export function ContactsSection({ infoPage }: ContactsSectionProps) {
  const { ref, isInView } = useInView();
  useScrollGoal('contacts', ref);

  // Parse contact info from WordPress page or use defaults
  const contacts = {
    email: 'info@strah.fun',
    address: 'Онлайн по всему миру',
  };

  return (
    <section id="contacts" className="py-10 md:py-12 lg:py-16" ref={ref}>
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div>
            <h2
              className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              Контакты
            </h2>
            
            <p
              className={`text-muted-foreground text-lg mb-10 transition-all duration-700 delay-100 ${
                isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              Готов ответить на ваши вопросы и обсудить возможности сотрудничества
            </p>

            <div
              className={`space-y-6 transition-all duration-700 delay-200 ${
                isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <a
                href={`mailto:${contacts.email}`}
                onClick={() => reachGoal('click_email')}
                className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">E-mail</div>
                  <div className="font-medium">{contacts.email}</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Формат</div>
                  <div className="font-medium">{contacts.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div
            className={`bg-card rounded-2xl p-8 md:p-10 border border-border transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <h3 className="font-display text-xl font-semibold mb-6">Реквизиты</h3>
            
            {infoPage ? (
              <div
                className="text-muted-foreground text-sm space-y-2 [&_p]:mb-2 [&_a]:hidden [&_.wp-block-button]:hidden [&_.wp-block-buttons]:hidden"
                dangerouslySetInnerHTML={{ __html: infoPage.content.rendered }}
              />
            ) : (
              <div className="text-muted-foreground text-sm space-y-4">
                <div>
                  <p className="font-semibold text-foreground mb-1">Контактные данные</p>
                  <p>Адрес: 350000, Краснодарский край, г. Краснодар, ул. Красная, дом 180, оф. 418.</p>
                  <p>Почта: <a href="mailto:info@strah.fun" className="text-foreground hover:text-primary transition-colors">info@strah.fun</a></p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Реквизиты</p>
                  <p>ИП Шумкин А.А.</p>
                  <p>ИНН 235210581034 / ОГРН 317237500201822</p>
                  <p>Юр. адрес: 350000, Краснодарский край, г. Краснодар, ул. Красная, дом 180, оф. 418.</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Условия доставки</p>
                  <p>Консультации по Zoom или лично.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
