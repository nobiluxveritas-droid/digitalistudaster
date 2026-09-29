import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import ProblemSection from '../components/home/ProblemSection';
import PillarSection from '../components/home/PillarSection';
import DigitalShowcaseSection from '../components/home/DigitalShowcaseSection';
import FeaturedCoursesSection from '../components/home/FeaturedCoursesSection';
import WhoIsItForSection from '../components/home/WhoIsItForSection';
import AISection from '../components/home/AISection';
import AIHighlightSection from '../components/home/AIHighlightSection';
import WebSection from '../components/home/WebSection';
import MarketingHighlight from '../components/home/MarketingHighlight';
import AboutSection from '../components/home/AboutSection';
import CTASection from '../components/shared/CTASection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CompanySection from '../components/home/CompanySection';
import ReferencesSection from '../components/home/ReferencesSection';


export default function Home() {
  useEffect(() => {
    document.title = 'Digitális TudásTér – Weboldal, AI, Google és Canva képzések érthetően';
  }, []);

  return (
    <div className="pb-16 lg:pb-0">
      <HeroSection />
      <ProblemSection />
      <PillarSection />
      <DigitalShowcaseSection />
      <FeaturedCoursesSection />
      <WhoIsItForSection />
      <AISection />
      <AIHighlightSection />
      <CompanySection />
      <WebSection />
      <MarketingHighlight />

      <ReferencesSection />
      <TestimonialsSection />
      <AboutSection />
      <CTASection
        title="Kezdd ott, ahol most tartasz."
        subtitle="Válaszd ki, mi érdekel leginkább, és tedd meg az első lépést."
        buttons={[
          { label: 'Tanfolyamot keresek', to: '/tanfolyamok' },
          { label: 'AI segítséget keresek', to: '/ai-alapozas' },
          { label: 'Weboldalt szeretnék', to: '/weboldal-keszites' },
          { label: 'Beszéljünk róla', to: '/konzultacio' },
        ]}
      />

      {/* Mobile sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-3 py-2 bg-white/95 backdrop-blur-md border-t border-soft-border shadow-lg"
        style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}>
        <Link to="/konzultacio"
          className="flex items-center justify-center gap-2 w-full bg-pulse-orange hover:bg-pulse-orange/90 text-white font-semibold py-2 rounded-[8px] transition-all text-sm">
          Konzultációt kérek <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}