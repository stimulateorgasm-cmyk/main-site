import { useInView } from '@/hooks/useInView';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

import cert1 from '@/assets/certificates/cert-1.jpg';
import cert2 from '@/assets/certificates/cert-2.jpg';
import cert3 from '@/assets/certificates/cert-3.jpeg';
import cert4 from '@/assets/certificates/cert-4.jpg';
import cert5 from '@/assets/certificates/cert-5.jpg';
import cert6 from '@/assets/certificates/cert-6.jpg';
import cert7 from '@/assets/certificates/cert-7.jpg';
import cert8 from '@/assets/certificates/cert-8.jpg';
import cert9 from '@/assets/certificates/cert-9.png';
import cert10 from '@/assets/certificates/cert-10.jpg';
import cert11 from '@/assets/certificates/cert-11.jpg';
import cert12 from '@/assets/certificates/cert-12.jpg';
import cert13 from '@/assets/certificates/cert-13.jpg';
import cert14 from '@/assets/certificates/cert-14.jpg';
import cert15 from '@/assets/certificates/cert-15.jpg';
import cert16 from '@/assets/certificates/cert-16.jpg';
import cert17 from '@/assets/certificates/cert-17.jpg';

interface Certificate {
  id: number;
  image: string;
  title: string;
  orientation: 'portrait' | 'landscape';
}

const certificates: Certificate[] = [
  { id: 1, image: cert1, title: 'Психология', orientation: 'portrait' },
  { id: 2, image: cert2, title: 'Гипноз', orientation: 'portrait' },
  { id: 3, image: cert3, title: 'Психосоматика', orientation: 'landscape' },
  { id: 4, image: cert4, title: 'Журналистика', orientation: 'portrait' },
  { id: 5, image: cert5, title: 'Регрессивная гипнотерапия', orientation: 'portrait' },
  { id: 17, image: cert17, title: 'Расстройства пищевого поведения', orientation: 'landscape' },
  { id: 6, image: cert6, title: 'Психосоматика', orientation: 'portrait' },
  { id: 7, image: cert7, title: 'Работа со страхами', orientation: 'portrait' },
  { id: 8, image: cert8, title: 'Ментализм', orientation: 'portrait' },
  { id: 9, image: cert9, title: 'Менеджмент', orientation: 'portrait' },
  { id: 10, image: cert10, title: 'Бизнес', orientation: 'portrait' },
  { id: 11, image: cert11, title: 'Реклама ВК', orientation: 'portrait' },
  { id: 12, image: cert12, title: 'SMM ВК', orientation: 'portrait' },
  { id: 13, image: cert13, title: 'Digital-маркетинг', orientation: 'portrait' },
  { id: 14, image: cert14, title: 'Реклама', orientation: 'portrait' },
  { id: 15, image: cert15, title: 'SMM ОК', orientation: 'portrait' },
  { id: 16, image: cert16, title: 'Предпринимательство', orientation: 'portrait' },
];

export function CertificatesSection() {
  const { ref, isInView } = useInView();
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const scrollSpeed = 1;
  const scrollIntervalMs = 30;

  const startAutoScroll = () => {
    if (intervalRef.current) return;
    
    intervalRef.current = setInterval(() => {
      if (containerRef.current && !isPaused) {
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
        
        if (scrollLeft + clientWidth >= scrollWidth - 1) {
          containerRef.current.scrollLeft = 0;
        } else {
          containerRef.current.scrollLeft += scrollSpeed;
        }
      }
    }, scrollIntervalMs);
  };

  const stopAutoScroll = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (isInView && !isPaused) {
      startAutoScroll();
    } else {
      stopAutoScroll();
    }
    
    return () => stopAutoScroll();
  }, [isInView, isPaused]);

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      // Останавливаем автопрокрутку
      setIsPaused(true);
      
      // Сброс предыдущего таймера
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
      
      const scrollAmount = 450; // ~2 сертификата
      const currentScroll = containerRef.current.scrollLeft;
      const newPosition = direction === 'left' 
        ? Math.max(0, currentScroll - scrollAmount)
        : currentScroll + scrollAmount;
      containerRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
      
      // Возобновляем автопрокрутку через 3 секунды
      pauseTimeoutRef.current = setTimeout(() => {
        setIsPaused(false);
      }, 3000);
    }
  };

  return (
    <section className="py-10 md:py-12 lg:py-16 bg-secondary/50" ref={ref}>
      <div className="container-wide">
        <div
          className={`flex items-center justify-between mb-10 md:mb-12 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">Дипломы и сертификаты</h2>
          
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${
                isPaused 
                  ? 'border-primary bg-primary text-primary-foreground' 
                  : 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
              }`}
              aria-label="Прокрутить влево"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${
                isPaused 
                  ? 'border-primary bg-primary text-primary-foreground' 
                  : 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
              }`}
              aria-label="Прокрутить вправо"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className={`flex items-center gap-6 overflow-x-auto scrollbar-hide pb-4 transition-all duration-700 delay-200 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {certificates.map((cert) => (
            <div key={cert.id} className="flex-shrink-0 flex flex-col items-center">
              <div
                className={`h-72 bg-background rounded-lg shadow-sm border border-border overflow-hidden group cursor-pointer relative ${
                  cert.orientation === 'landscape' ? 'min-w-[380px]' : 'min-w-[200px]'
                }`}
                onClick={() => setSelectedCert(cert)}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="h-full w-auto object-contain mx-auto transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3">
                    <ZoomIn size={24} className="text-primary" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm font-medium text-foreground/80 text-center">
                {cert.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      <CertificateModal
        selectedCert={selectedCert}
        onClose={() => setSelectedCert(null)}
        onNavigate={(cert) => setSelectedCert(cert)}
        certificates={certificates}
      />
    </section>
  );
}

function CertificateModal({
  selectedCert,
  onClose,
  onNavigate,
  certificates,
}: {
  selectedCert: Certificate | null;
  onClose: () => void;
  onNavigate: (cert: Certificate) => void;
  certificates: Certificate[];
}) {
  const touchStartX = useRef(0);

  const currentIndex = selectedCert
    ? certificates.findIndex((c) => c.id === selectedCert.id)
    : -1;

  const goTo = useCallback(
    (dir: 'prev' | 'next') => {
      if (currentIndex < 0) return;
      const next =
        dir === 'next'
          ? (currentIndex + 1) % certificates.length
          : (currentIndex - 1 + certificates.length) % certificates.length;
      onNavigate(certificates[next]);
    },
    [currentIndex, certificates, onNavigate],
  );

  useEffect(() => {
    if (!selectedCert) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goTo('next');
      else if (e.key === 'ArrowLeft') goTo('prev');
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedCert, goTo]);

  return (
    <Dialog open={!!selectedCert} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 rounded-full p-2 hover:bg-white transition-colors"
          aria-label="Закрыть"
        >
          <X size={24} className="text-foreground" />
        </button>

        {/* Prev */}
        <button
          onClick={() => goTo('prev')}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full p-2 hover:bg-white transition-colors"
          aria-label="Предыдущий"
        >
          <ChevronLeft size={24} className="text-foreground" />
        </button>

        {/* Next */}
        <button
          onClick={() => goTo('next')}
          className="absolute right-14 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full p-2 hover:bg-white transition-colors"
          aria-label="Следующий"
        >
          <ChevronRight size={24} className="text-foreground" />
        </button>

        {selectedCert && (
          <img
            src={selectedCert.image}
            alt={selectedCert.title}
            className="w-full h-auto max-h-[90vh] object-contain rounded-lg select-none"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 50) {
                goTo(diff > 0 ? 'next' : 'prev');
              }
            }}
            draggable={false}
          />
        )}

        {/* Counter */}
        {selectedCert && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
            {currentIndex + 1} / {certificates.length}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
