import { Button } from '@/components/ui/button';
import { Send, Youtube, Instagram, ChevronsDown } from 'lucide-react';
import heroPhoto from '@/assets/hero-photo.webp';
import { reachGoal } from '@/lib/ym';

const socialLinks = [{
  icon: Send,
  href: 'https://t.me/stateofshumkin',
  label: 'Telegram'
}, {
  icon: Youtube,
  href: 'https://www.youtube.com/@stateofshumkin',
  label: 'YouTube'
}, {
  icon: Instagram,
  href: 'https://www.instagram.com/ahilleon',
  label: 'Instagram'
}];
export function HeroSection() {
  return <section className="flex flex-col lg:flex-row relative lg:min-h-screen" style={{ minHeight: '100svh' }}>
      {/* Mobile - Full-screen photo background */}
      <div className="lg:hidden absolute inset-0 z-0 hero-mobile-bg">
        <img
          src={heroPhoto} width="914" height="1824"
          alt="Антон Шумкин"
          sizes="100vw"
          className="w-full h-full object-cover object-top"
        />
        {/* Gradient: dark at top for title, transparent middle for photo, dark at bottom for text */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" />
      </div>

      {/* Mobile layout - title top, text bottom over full photo */}
      <div className="lg:hidden relative z-10 flex flex-col pt-24 pb-20 px-6 hero-mobile-content" style={{ minHeight: '100svh' }}>
        {/* Top - Title */}
        <div className="mb-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-white">
            <span className="block opacity-0 animate-fade-up stagger-1">Свобода</span>
            <span className="block opacity-0 animate-fade-up stagger-2">Уверенность</span>
            <span className="block opacity-0 animate-fade-up stagger-3">Энергия</span>
          </h1>
        </div>

        {/* Bottom - Subtitle + CTA */}
        <div className="mt-auto">
          <p className="text-base text-white/85 max-w-sm mb-6 opacity-0 animate-fade-up stagger-4">
            Помогаю людям наслаждаться яркой и полной жизнью. Освобождаю от страхов и комплексов в сферах отношений, секса, денег и реализации.
          </p>
          <div className="opacity-0 animate-fade-up stagger-5">
            <Button size="lg" className="group" asChild>
              <a href="https://t.me/ahilleon" target="_blank" rel="noopener noreferrer">
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                Связаться со мной
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop - Left side Content */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center px-16 xl:px-24">
        <div className="max-w-xl">
          <div className="mb-6 md:mb-8">
            <h1 className="font-display text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="block opacity-0 animate-fade-up stagger-1">Свобода</span>
              <span className="block opacity-0 animate-fade-up stagger-2">Уверенность</span>
              <span className="block opacity-0 animate-fade-up stagger-3">Энергия</span>
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-md mb-8 opacity-0 animate-fade-up stagger-4">
            Помогаю людям наслаждаться яркой и полной жизнью. Освобождаю от страхов и комплексов в сферах отношений, секса, денег и реализации.
          </p>
          <div className="opacity-0 animate-fade-up stagger-5">
            <Button size="lg" className="group" asChild>
              <a href="https://t.me/ahilleon" target="_blank" rel="noopener noreferrer">
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                Связаться со мной
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Right side - Image with overlay (desktop) */}
      <div className="hidden lg:flex w-1/2 relative">
        {/* Hero image */}
        <img fetchpriority="high"
          src={heroPhoto} width="914" height="1824"
          alt="Антон Шумкин"
          sizes="50vw"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Social links - vertical on right */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4">
          {socialLinks.map(social => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" onClick={() => reachGoal('click_social', { platform: social.label })} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors">
              <social.icon size={18} />
            </a>)}
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-12 left-28 right-12">
          <p className="text-white text-xl font-display font-semibold mb-1">Антон Шумкин</p>
          <p className="text-white/80 text-sm leading-relaxed max-w-md">
            Психолог-консультант со специализацией «гипноз<br />
            и гипнотерапия», мастер управления медитациями,<br />
            мастер оргазмов в гипнозе
          </p>
        </div>
      </div>

      {/* Centered "ВНИЗ" button - positioned at the center of the entire screen */}
      <div className="hidden lg:flex absolute left-[55%] -translate-x-1/2 bottom-8 z-20">
        <a
          href="#principles"
          className="flex flex-col items-center gap-2 text-white hover:text-white/80 transition-colors cursor-pointer group"
        >
          <span className="text-sm font-medium tracking-[0.3em]" style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)'
          }}>
            ВНИЗ
          </span>
          <ChevronsDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>

      {/* Mobile social links */}
      <div className="lg:hidden absolute bottom-6 left-6 right-6 flex justify-center gap-4 z-10">
        {socialLinks.map(social => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" onClick={() => reachGoal('click_social', { platform: social.label })} className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 transition-colors">
            <social.icon size={18} />
          </a>)}
      </div>
    </section>;
}