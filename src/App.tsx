import { useMemo, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TransformationShowcase } from './components/TransformationShowcase';
import { HowItWorksSection } from './components/HowItWorksSection';
import { OfferAndAudienceSection } from './components/OfferAndAudienceSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { MobileStickyBar } from './components/MobileStickyBar';
import {
  buildWhatsAppUrl,
  normalizeBusinessHandle,
  type NicheId,
} from './config/studio';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const [niche, setNiche] = useState<NicheId>('barbearia');
  const [businessInput, setBusinessInput] = useState<string>('');
  const heroCtaRef = useRef<HTMLAnchorElement | null>(null);

  useScrollReveal();

  const normalizedBusiness = useMemo(
    () => normalizeBusinessHandle(businessInput),
    [businessInput],
  );

  const waUrl = useMemo(
    () =>
      buildWhatsAppUrl({
        businessInput,
        niche,
      }),
    [businessInput, niche],
  );

  return (
    <div className="min-h-screen bg-[#0F2A23] text-[#F5F3EE]">
      <Navbar waUrl={waUrl} />

      <main>
        <HeroSection waUrl={waUrl} ctaRef={heroCtaRef} />
        <TransformationShowcase
          niche={niche}
          onNicheChange={setNiche}
          businessInput={businessInput}
          onBusinessInputChange={setBusinessInput}
          normalizedBusiness={normalizedBusiness}
          waUrl={waUrl}
        />
        <HowItWorksSection />
        <OfferAndAudienceSection waUrl={waUrl} />
        <FaqSection />
        <FinalCtaAndFooter waUrl={waUrl} />
      </main>

      <MobileStickyBar waUrl={waUrl} heroCtaRef={heroCtaRef} />
    </div>
  );
}
