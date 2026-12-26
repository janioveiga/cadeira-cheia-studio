import type { RefObject } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COPY } from '../config/studio';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  waUrl: string;
  ctaRef: RefObject<HTMLAnchorElement | null>;
}

export function HeroSection({ waUrl, ctaRef }: HeroSectionProps) {
  return (
    <section
      id="topo"
      className="bg-[#0F2A23] pt-18 pb-10 sm:pt-24 sm:pb-16 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-24 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Coluna de texto (esquerda no desktop) */}
        <div className="lg:col-span-7">
          <p className="text-[0.7rem] leading-[1.45] font-semibold tracking-[0.16em] text-[#C9975E] uppercase sm:text-[0.72rem]">
            {COPY.badge}
          </p>

          <h1 className="mt-3.5 max-w-[14ch] text-balance font-display text-[2.15rem] leading-[1.06] font-semibold tracking-[-0.02em] text-[#F5F3EE] sm:mt-5 sm:text-[3.3rem] lg:text-[3.9rem] xl:text-[4.3rem]">
            {COPY.heroTitleBefore}
            <em className="font-semibold italic text-[#C9975E]">
              {COPY.heroTitleAccent}
            </em>
            {COPY.heroTitleAfter}
          </h1>

          <p className="mt-4 max-w-[44ch] text-[0.96rem] leading-[1.6] text-[#F5F3EE]/78 sm:mt-6 sm:text-[1.08rem] sm:leading-[1.65]">
            {COPY.heroSubtitle}
          </p>

          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8">
            <a
              ref={ctaRef}
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-gold inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 text-[0.88rem] font-bold sm:w-auto sm:gap-2.5 sm:px-8 sm:py-4 sm:text-[0.96rem]"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 sm:h-5 sm:w-5" />
              <span>{COPY.cta}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[2.2]" aria-hidden="true" />
            </a>

            <p className="text-[0.82rem] text-[#F5F3EE]/68 sm:text-[0.84rem]">
              {COPY.note}
            </p>
          </div>
        </div>

        {/* Fotografia limpa e sem gradientes (topo compacto no mobile, vertical no desktop) */}
        <div className="order-first lg:order-last lg:col-span-5">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#173A30] lg:aspect-[4/5]">
            <img
              src="/images/hero-barber.webp"
              alt="Interior de barbearia em verde profundo com cadeira clássica de couro preto e espelhos iluminados em âmbar"
              fetchPriority="high"
              width={1600}
              height={900}
              className="h-full w-full object-cover object-[64%_center]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
