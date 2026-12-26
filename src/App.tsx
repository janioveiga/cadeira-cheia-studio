import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TransformationShowcase } from './components/TransformationShowcase';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PostPreviewSection } from './components/PostPreviewSection';
import { OfferAndAudienceSection } from './components/OfferAndAudienceSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { buildWhatsAppUrl } from './config/studio';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const waUrl = buildWhatsAppUrl();

  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#0F2A23] text-[#F5F3EE]">
      <Navbar />

      <main>
        <HeroSection waUrl={waUrl} />
        <TransformationShowcase />
        <HowItWorksSection />
        <PostPreviewSection />
        <OfferAndAudienceSection />
        <FaqSection />
        <FinalCtaAndFooter waUrl={waUrl} />
      </main>
    </div>
  );
}
