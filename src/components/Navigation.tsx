import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { reachGoal } from '@/lib/ym';

const navItems = [
  { href: '#about', label: 'Обо мне' },
  { href: '#work-with', label: 'С чем я работаю?' },
  { href: '#how-it-works', label: 'Как всё устроено?' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#blog', label: 'Блог' },
  { href: '#courses', label: 'Проекты' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const sectionIds = navItems.map(i => i.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection('#' + id);
          }
        },
        { threshold: 0.2, rootMargin: '-80px 0px 0px 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (location.pathname !== '/') {
      e.preventDefault();
      navigate('/' + href);
    }
  };

  const isActive = (href: string) => activeSection === href;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-lg'
          : 'bg-background shadow-[0_0px_40px_0px_rgba(0,0,0,0.06)]'
      }`}
    >
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="font-display text-lg md:text-xl font-bold text-foreground tracking-tight uppercase">
            Антон Шумкин
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-3 py-1.5 rounded-full text-[15px] transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-secondary text-foreground font-semibold'
                    : 'text-foreground/70 hover:bg-secondary/50 hover:text-foreground'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="w-px h-5 bg-border mx-2" />
            <Button size="sm" asChild>
              <a href="#diagnostic" onClick={(e) => { reachGoal('click_nav_cta'); handleNavClick(e, '#diagnostic'); }}>
                Записаться на сессию
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-[15px] transition-all duration-200 ${
                    isActive(item.href)
                      ? 'bg-secondary text-foreground font-semibold'
                      : 'text-foreground/70 hover:bg-secondary/50 hover:text-foreground'
                  }`}
                  onClick={(e) => {
                    handleNavClick(e, item.href);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <Button className="w-full" asChild>
                  <a href="#diagnostic" onClick={(e) => {
                    reachGoal('click_nav_cta');
                    handleNavClick(e, '#diagnostic');
                    setIsMobileMenuOpen(false);
                  }}>
                    Записаться на сессию
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
