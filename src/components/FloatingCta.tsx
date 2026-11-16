import { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import { reachGoal } from '@/lib/ym';

export function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after user has scrolled past the hero section (~80vh)
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // check initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed z-50 transition-all duration-500 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      {/* Desktop: small button bottom-right */}
      <div className="hidden sm:block bottom-6 right-6 fixed">
        <a
          href="https://t.me/ahilleon"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => reachGoal('click_floating_cta')}
          className="group flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          aria-label="Связаться в Telegram"
        >
          <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          <span className="text-sm">Связаться</span>
        </a>
      </div>

      {/* Mobile: bottom bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border shadow-lg">
        <a
          href="https://t.me/ahilleon"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => reachGoal('click_floating_cta')}
          className="flex items-center justify-center gap-3 w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 transition-colors"
          aria-label="Связаться в Telegram"
        >
          <Send className="w-5 h-5" />
          Связаться со мной в Telegram
        </a>
      </div>
    </div>
  );
}
