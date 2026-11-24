import { Send, Youtube, Instagram, LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ComponentType } from 'react';
import { reachGoal } from '@/lib/ym';
import { ARTICLES, articlePath } from '@/seo/articles';

// VK icon component
const VkIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.525-2.049-1.714-1.033-1.001-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.684 4 8.245c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.847 2.455 2.27 4.607 2.861 4.607.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.814-.542 1.27-1.422 2.18-3.607 2.18-3.607.119-.254.322-.491.762-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.475-.085.72-.576.72z"/>
  </svg>
);

interface SocialLink {
  icon: LucideIcon | ComponentType<{ size?: number }>;
  href: string;
  label: string;
}

const socialLinks: SocialLink[] = [
  { icon: Send, href: 'https://t.me/ahilleon', label: 'Telegram' },
  { icon: VkIcon, href: 'https://vk.com/ahilleon', label: 'VK' },
  { icon: Instagram, href: 'https://www.instagram.com/ahilleon', label: 'Instagram' },
  { icon: Youtube, href: 'https://www.youtube.com/@stateofshumkin', label: 'YouTube' },
];

const navLinks = [
  { label: 'Обо мне', href: '#about' },
  { label: 'С чем я работаю?', href: '#work-with' },
  { label: 'Блог', href: '#blog' },
  { label: 'Видео', href: 'https://www.youtube.com/@stateofshumkin', external: true },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Доп. информация', href: '/info' },
];

export function Footer() {
  const publishedArticles = ARTICLES.filter((a) => !a.draft);

  return (
    <footer className="section-dark py-12 md:py-16">
      <div className="container max-w-[1200px] mx-auto px-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <h2 className="font-display text-xl md:text-2xl font-bold text-white tracking-tight uppercase">
            Антон Шумкин
          </h2>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-4 mb-10">
          {socialLinks.map((social) => {
            const IconComponent = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => reachGoal('click_social', { platform: social.label })}
                className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white/60 transition-colors"
                aria-label={social.label}
              >
                <IconComponent size={20} />
              </a>
            );
          })}
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10">
          {navLinks.map((link) => (
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ) : link.href.startsWith('/') ? (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            )
          ))}
        </nav>

        {/* Articles */}
        {publishedArticles.length > 0 && (
          <nav className="mb-10">
            <h3 className="text-sm font-semibold text-white/90 text-center mb-4">Статьи</h3>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {publishedArticles.map((a) => (
                <li key={a.slug}>
                  <Link
                    to={articlePath(a.slug)}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Contacts and requisites - 3 column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-sm">
          {/* Left column - email */}
          <div className="space-y-2 text-white/70 md:text-left text-center">
            <p className="flex items-center gap-2 justify-center md:justify-start">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:info@strah.fun" onClick={() => reachGoal('click_email')} className="hover:text-white transition-colors">
                info@strah.fun
              </a>
            </p>
          </div>

          {/* Center column - company info */}
          <div className="text-white/70 text-center">
            <p>ИП Шумкин А.А.</p>
            <p>ИНН 235210581034</p>
          </div>

          {/* Right column - copyright */}
          <div className="text-white/50 text-center md:text-right">
            <p>© 2026</p>
          </div>
        </div>

        {/* Legal links */}
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs text-white/50">
          <Link to="/privacy-policy" className="hover:text-white/70 transition-colors">
            Политика конфиденциальности
          </Link>
          <Link to="/user-agreement" className="hover:text-white/70 transition-colors">
            Пользовательское соглашение
          </Link>

          {/* Партнёрская ссылка b17.ru — баннер 88x31 */}
          <a
            href="https://www.b17.ru/"
            target="_blank"
            rel="nofollow noopener noreferrer"
            onClick={() => reachGoal('click_b17', { partner: 'b17' })}
            className="hover:opacity-80 transition-opacity"
            title="Антон Шумкин на B17.ru"
          >
            <img
              src="https://www.b17.ru/img/b17_88x31_b_retina.png"
              width="88"
              height="31"
              alt="Антон Шумкин на B17.ru"
              className="inline-block align-middle h-[31px] w-auto"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
