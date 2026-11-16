import { useInView } from "@/hooks/useInView";
import { ChevronLeft, ChevronRight, ZoomIn, X } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

import cert1 from "@/assets/certificates/cert-1.webp";
import cert2 from "@/assets/certificates/cert-2.webp";
import cert3 from "@/assets/certificates/cert-3.webp";
import cert4 from "@/assets/certificates/cert-4.webp";
import cert5 from "@/assets/certificates/cert-5.webp";
import cert6 from "@/assets/certificates/cert-6.webp";
import cert7 from "@/assets/certificates/cert-7.webp";
import cert8 from "@/assets/certificates/cert-8.webp";
import cert9 from "@/assets/certificates/cert-9.webp";
import cert10 from "@/assets/certificates/cert-10.webp";
import cert11 from "@/assets/certificates/cert-11.webp";
import cert12 from "@/assets/certificates/cert-12.webp";
import cert13 from "@/assets/certificates/cert-13.webp";
import cert14 from "@/assets/certificates/cert-14.webp";
import cert15 from "@/assets/certificates/cert-15.webp";
import cert16 from "@/assets/certificates/cert-16.webp";
import cert17 from "@/assets/certificates/cert-17.webp";

import cert1Thumb from "@/assets/certificates/cert-1_thumb.webp";
import cert2Thumb from "@/assets/certificates/cert-2_thumb.webp";
import cert3Thumb from "@/assets/certificates/cert-3_thumb.webp";
import cert4Thumb from "@/assets/certificates/cert-4_thumb.webp";
import cert5Thumb from "@/assets/certificates/cert-5_thumb.webp";
import cert6Thumb from "@/assets/certificates/cert-6_thumb.webp";
import cert7Thumb from "@/assets/certificates/cert-7_thumb.webp";
import cert8Thumb from "@/assets/certificates/cert-8_thumb.webp";
import cert9Thumb from "@/assets/certificates/cert-9_thumb.webp";
import cert10Thumb from "@/assets/certificates/cert-10_thumb.webp";
import cert11Thumb from "@/assets/certificates/cert-11_thumb.webp";
import cert12Thumb from "@/assets/certificates/cert-12_thumb.webp";
import cert13Thumb from "@/assets/certificates/cert-13_thumb.webp";
import cert14Thumb from "@/assets/certificates/cert-14_thumb.webp";
import cert15Thumb from "@/assets/certificates/cert-15_thumb.webp";
import cert16Thumb from "@/assets/certificates/cert-16_thumb.webp";
import cert17Thumb from "@/assets/certificates/cert-17_thumb.webp";

interface Certificate { width: number; height: number;
  id: number;
  image: string;
  thumbImage: string;
  title: string;
  orientation: "portrait" | "landscape";
}

const certificates: Certificate[] = [
  { id: 1, image: cert1, thumbImage: cert1Thumb, title: "Психология", orientation: "portrait", width: 1024, height: 721 },
  { id: 2, image: cert2, thumbImage: cert2Thumb, title: "Гипноз", orientation: "portrait", width: 1024, height: 734 },
  { id: 3, image: cert3, thumbImage: cert3Thumb, title: "Психосоматика", orientation: "landscape", width: 684, height: 1024 },
  { id: 4, image: cert4, thumbImage: cert4Thumb, title: "Журналистика", orientation: "portrait", width: 1024, height: 767 },
  { id: 5, image: cert5, thumbImage: cert5Thumb, title: "Регрессивная гипнотерапия", orientation: "portrait", width: 1024, height: 732 },
  { id: 17, image: cert17, thumbImage: cert17Thumb, title: "Расстройства пищевого поведения", orientation: "landscape", width: 1600, height: 1131 },
  { id: 6, image: cert6, thumbImage: cert6Thumb, title: "Психосоматика", orientation: "portrait", width: 1024, height: 736 },
  { id: 7, image: cert7, thumbImage: cert7Thumb, title: "Работа со страхами", orientation: "portrait", width: 1024, height: 736 },
  { id: 8, image: cert8, thumbImage: cert8Thumb, title: "Ментализм", orientation: "portrait", width: 1024, height: 722 },
  { id: 9, image: cert9, thumbImage: cert9Thumb, title: "Менеджмент", orientation: "portrait", width: 1024, height: 738 },
  { id: 10, image: cert10, thumbImage: cert10Thumb, title: "Бизнес", orientation: "portrait", width: 800, height: 566 },
  { id: 11, image: cert11, thumbImage: cert11Thumb, title: "Реклама ВК", orientation: "portrait", width: 1016, height: 1016 },
  { id: 12, image: cert12, thumbImage: cert12Thumb, title: "SMM ВК", orientation: "portrait", width: 1024, height: 1024 },
  { id: 13, image: cert13, thumbImage: cert13Thumb, title: "Digital-маркетинг", orientation: "portrait", width: 755, height: 1024 },
  { id: 14, image: cert14, thumbImage: cert14Thumb, title: "Реклама", orientation: "portrait", width: 1024, height: 727 },
  { id: 15, image: cert15, thumbImage: cert15Thumb, title: "SMM ОК", orientation: "portrait", width: 724, height: 1024 },
  { id: 16, image: cert16, thumbImage: cert16Thumb, title: "Предпринимательство", orientation: "portrait", width: 732, height: 1024 },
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

  const scroll = (direction: "left" | "right") => {
    if (containerRef.current) {
      setIsPaused(true);

      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }

      const scrollAmount = 450;
      const currentScroll = containerRef.current.scrollLeft;
      const newPosition = direction === "left"
        ? Math.max(0, currentScroll - scrollAmount)
        : currentScroll + scrollAmount;
      containerRef.current.scrollTo({ left: newPosition, behavior: "smooth" });

      pauseTimeoutRef.current = setTimeout(() => {
        setIsPaused(false);
      }, 3000);
    }
  };

  return (
    <section className="py-10 md:py-12 lg:py-16 bg-secondary/50" ref={ref}>
      <div className="container-wide">
        <div
          className={"flex items-center justify-between mb-10 md:mb-12 transition-all duration-700 " + (
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">Дипломы и сертификаты</h2>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className={"w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors " + (
                isPaused
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              )}
              aria-label="Прокрутить влево"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className={"w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors " + (
                isPaused
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              )}
              aria-label="Прокрутить вправо"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className={"flex items-center gap-6 overflow-x-auto scrollbar-hide pb-4 transition-all duration-700 delay-200 " + (
            isInView ? "opacity-100" : "opacity-0"
          )}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {certificates.map((cert) => (
            <div key={cert.id} className="flex-shrink-0 flex flex-col items-center">
              <div
                className={"h-72 bg-background rounded-lg shadow-sm border border-border overflow-hidden group cursor-pointer relative " + (
                  cert.orientation === "landscape" ? "min-w-[380px]" : "min-w-[200px]"
                )}
                onClick={() => setSelectedCert(cert)}
              >
                <img width={cert.width} height={cert.height}
                  src={cert.thumbImage}
                  alt={cert.title}
                  loading="lazy"
                  sizes={cert.orientation === "landscape" ? "380px" : "200px"}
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
    (dir: "prev" | "next") => {
      if (currentIndex < 0) return;
      const next =
        dir === "next"
          ? (currentIndex + 1) % certificates.length
          : (currentIndex - 1 + certificates.length) % certificates.length;
      onNavigate(certificates[next]);
    },
    [currentIndex, certificates, onNavigate],
  );

  useEffect(() => {
    if (!selectedCert) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo("next");
      else if (e.key === "ArrowLeft") goTo("prev");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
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

        <button
          onClick={() => goTo("prev")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full p-2 hover:bg-white transition-colors"
          aria-label="Предыдущий"
        >
          <ChevronLeft size={24} className="text-foreground" />
        </button>

        <button
          onClick={() => goTo("next")}
          className="absolute right-14 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full p-2 hover:bg-white transition-colors"
          aria-label="Следующий"
        >
          <ChevronRight size={24} className="text-foreground" />
        </button>

        {selectedCert && (
          <img
            src={selectedCert.image} width={selectedCert.width} height={selectedCert.height}
            alt={selectedCert.title}
            className="w-full h-auto max-h-[90vh] object-contain rounded-lg select-none"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 50) {
                goTo(diff > 0 ? "next" : "prev");
              }
            }}
            draggable={false}
          />
        )}

        {selectedCert && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
            {currentIndex + 1} / {certificates.length}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}