import { useInView } from '@/hooks/useInView';
import { type ReactNode, type RefObject } from 'react';

interface SectionLayoutProps {
  id?: string;
  title?: string;
  titleAs?: 'h1' | 'h2' | 'h3';
  subtitle?: string;
  className?: string;
  container?: 'narrow' | 'wide' | 'full';
  dark?: boolean;
  children: ReactNode;
}

const containerClasses = {
  narrow: 'container-narrow',
  wide: 'container-wide',
  full: 'container max-w-full px-4 md:px-8',
};

export function SectionLayout({
  id,
  title,
  titleAs: TitleTag = 'h2',
  subtitle,
  className = '',
  container = 'narrow',
  dark = false,
  children,
}: SectionLayoutProps) {
  const { ref } = useInView();

  const sectionClass = dark
    ? `section-dark ${className}`
    : className;

  return (
    <section
      id={id}
      ref={ref as RefObject<HTMLElement | null>}
      className={`py-10 md:py-12 lg:py-16 ${sectionClass}`}
    >
      <div className={containerClasses[container]}>
        {title && (
          <div className="mb-8 md:mb-10">
            <TitleTag className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              {title}
            </TitleTag>
            {subtitle && (
              <p className="text-muted-foreground text-lg mt-2">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
