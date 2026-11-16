import React, { Suspense } from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { PrinciplesSection } from '@/components/sections/PrinciplesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { FormatSection } from '@/components/sections/FormatSection';
import { WorkWithSection } from '@/components/sections/WorkWithSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TargetAudienceSection } from '@/components/sections/TargetAudienceSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { DiagnosticSection } from '@/components/sections/DiagnosticSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { Footer } from '@/components/Footer';
import { FloatingCta } from '@/components/FloatingCta';
import { useWordPress } from '@/hooks/useWordPress';

// Ленивая загрузка секций ниже линии сгиба
// Код этих секций не попадает в основной бандл → JS парсится быстрее → LCP раньше
const CertificatesSection = React.lazy(() =>
  import('@/components/sections/CertificatesSection').then(m => ({ default: m.CertificatesSection }))
);
const ReviewsSection = React.lazy(() =>
  import('@/components/sections/ReviewsSection').then(m => ({ default: m.ReviewsSection }))
);
const BlogSection = React.lazy(() =>
  import('@/components/sections/BlogSection').then(m => ({ default: m.BlogSection }))
);
const CoursesSection = React.lazy(() =>
  import('@/components/sections/CoursesSection').then(m => ({ default: m.CoursesSection }))
);
const ContactsSection = React.lazy(() =>
  import('@/components/sections/ContactsSection').then(m => ({ default: m.ContactsSection }))
);

// Заглушка на время загрузки секции — минимальный div чтобы не сдвигать вёрстку
const SectionFallback = () => <div className="h-24" />;

const Index = () => {
  const { coursePages, infoPage } = useWordPress();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <PrinciplesSection />
        <AboutSection />
        <Suspense fallback={<SectionFallback />}>
          <CertificatesSection />
        </Suspense>
        <FormatSection />
        <WorkWithSection />
        <ServicesSection />
        <TargetAudienceSection />
        <HowItWorksSection />
        <DiagnosticSection />
        <Suspense fallback={<SectionFallback />}>
          <ReviewsSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <BlogSection />
        </Suspense>
        <CtaSection />
        <Suspense fallback={<SectionFallback />}>
          <CoursesSection courses={coursePages} />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ContactsSection infoPage={infoPage} />
        </Suspense>
      </main>
      <FloatingCta />
      <Footer />
    </div>
  );
};

export default Index;
