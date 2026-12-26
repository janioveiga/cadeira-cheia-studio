import { ArrowUpRight } from 'lucide-react';
import { COPY } from '../config/studio';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  waUrl: string;
}

export function HeroSection({ waUrl }: HeroSectionProps) {
  return (
    <section
      id="topo"
      className="relative flex min-h-[90svh] items-center justify-center overflow-hidden bg-[#0F2A23] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <img
        src="/images/hero-barber.webp"
        alt="Interior de barbearia em verde profundo com cadeira clássica de couro preto e espelhos iluminados em âmbar"
        fetchPriority="high"
        width={1600}
        height={900}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[64%_center] sm:object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#0F2A23]/76" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#C9975E] uppercase">
          {COPY.badge}
        </p>

        <h1 className="mt-4 max-w-[15ch] text-balance font-display text-[2.35rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[3.5rem] lg:text-[4.15rem]">
          {COPY.heroTitleBefore}
          <em className="font-semibold italic text-[#C9975E]">
            {COPY.heroTitleAccent}
          </em>
          {COPY.heroTitleAfter}
        </h1>

        <p className="mt-5 max-w-[52ch] text-balance text-[1rem] leading-[1.65] text-[#F5F3EE]/90 sm:text-[1.1rem]">
          {COPY.heroSubtitle}
        </p>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-gold mt-8 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[0.95rem] font-semibold sm:gap-2.5 sm:px-9 sm:py-4 sm:text-[1rem]"
        >
          <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 sm:h-5 sm:w-5" />
          <span>{COPY.cta}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[2.2]" aria-hidden="true" />
        </a>

        <p className="mt-3.5 text-[0.875rem] text-[#F5F3EE]/82">
          {COPY.note}
        </p>
      </div>
    </section>
  );
}
