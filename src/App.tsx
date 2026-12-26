import { useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TransformationShowcase } from './components/TransformationShowcase';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PostPreviewSection } from './components/PostPreviewSection';
import { OfferAndAudienceSection } from './components/OfferAndAudienceSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { MobileStickyBar } from './components/MobileStickyBar';
import { buildWhatsAppUrl } from './config/studio';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const heroCtaRef = useRef<HTMLAnchorElement | null>(null);
  const waUrl = buildWhatsAppUrl();

  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#0F2A23] text-[#F5F3EE]">
      <Navbar />

      <main>
        <HeroSection waUrl={waUrl} ctaRef={heroCtaRef} />
        <TransformationShowcase />
        <HowItWorksSection />
        <PostPreviewSection />
        <OfferAndAudienceSection />
        <FaqSection />
        <FinalCtaAndFooter waUrl={waUrl} />
      </main>

      <MobileStickyBar waUrl={waUrl} heroCtaRef={heroCtaRef} />
    </div>
  );
}
