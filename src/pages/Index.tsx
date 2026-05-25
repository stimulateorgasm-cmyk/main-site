import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { PrinciplesSection } from '@/components/sections/PrinciplesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { CertificatesSection } from '@/components/sections/CertificatesSection';
import { FormatSection } from '@/components/sections/FormatSection';
import { WorkWithSection } from '@/components/sections/WorkWithSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TargetAudienceSection } from '@/components/sections/TargetAudienceSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { DiagnosticSection } from '@/components/sections/DiagnosticSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { CoursesSection } from '@/components/sections/CoursesSection';
import { ContactsSection } from '@/components/sections/ContactsSection';
import { Footer } from '@/components/Footer';
import { LoadingScreen } from '@/components/LoadingScreen';
import { useWordPress } from '@/hooks/useWordPress';

const Index = () => {
  const { coursePages, infoPage, isLoading } = useWordPress();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <PrinciplesSection />
        <AboutSection />
        <CertificatesSection />
        <FormatSection />
        <WorkWithSection />
        <ServicesSection />
        <TargetAudienceSection />
        <HowItWorksSection />
        <DiagnosticSection />
        <ReviewsSection />
        <BlogSection />
        <CtaSection />
        <CoursesSection courses={coursePages} />
        <ContactsSection infoPage={infoPage} />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
