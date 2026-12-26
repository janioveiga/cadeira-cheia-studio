import type { RefObject } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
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
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0F2A23] md:items-center"
    >
      {/* Imagem de capa em alta prioridade (LCP) */}
      <img
        src="/images/hero-barber.webp"
        alt="Interior sofisticado de barbearia em verde profundo com cadeira clássica de couro preto e espelhos iluminados em âmbar"
        fetchPriority="high"
        width={1600}
        height={900}
        className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
      />

      {/* Gradientes atmosféricos verde profundo para contraste editorial */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(96deg, rgba(15,42,35,0.96) 0%, rgba(15,42,35,0.9) 38%, rgba(15,42,35,0.56) 66%, rgba(15,42,35,0.22) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(15,42,35,0.58) 0%, rgba(15,42,35,0.08) 32%, rgba(15,42,35,0.72) 76%, rgba(15,42,35,0.97) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Grão sutil editorial */}
      <div className="editorial-grain absolute inset-0" aria-hidden="true" />

      {/* Linhas arquitetônicas douradas discretas */}
      <div
        className="pointer-events-none absolute inset-x-3 top-18 bottom-4 border border-[#B8864F]/15 sm:inset-x-6 sm:top-24 sm:bottom-8 lg:inset-x-10"
        aria-hidden="true"
      >
        <span className="absolute -top-px -left-px h-6 w-6 border-t border-l border-[#C9975E]/60" />
        <span className="absolute -top-px -right-px h-6 w-6 border-t border-r border-[#C9975E]/60" />
        <span className="absolute -bottom-px -left-px h-6 w-6 border-b border-l border-[#C9975E]/60" />
        <span className="absolute -bottom-px -right-px h-6 w-6 border-b border-r border-[#C9975E]/60" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-5 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-14 lg:flex-row lg:items-end lg:px-16 lg:pt-32 lg:pb-16">
        <div className="max-w-2xl">
          {/* Selo verbatim */}
          <div className="inline-flex max-w-full items-start gap-2 rounded-2xl border border-[#B8864F]/45 bg-[#0F2A23]/72 px-3.5 py-1.5 backdrop-blur-sm sm:items-center sm:rounded-full">
            <Sparkles
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9975E] sm:mt-0"
              aria-hidden="true"
            />
            <span className="text-[0.68rem] leading-[1.35] font-semibold tracking-[0.09em] text-[#F5F3EE] uppercase sm:text-[0.74rem] sm:tracking-[0.1em]">
              {COPY.badge}
            </span>
          </div>

          {/* Título principal verbatim com destaque dourado itálico */}
          <h1 className="mt-5 max-w-[14ch] text-balance font-display text-[2.2rem] leading-[1.06] font-semibold tracking-[-0.02em] text-[#F5F3EE] sm:mt-6 sm:max-w-[16ch] sm:text-[3.35rem] lg:text-[4.1rem] xl:text-[4.4rem]">
            {COPY.heroTitleBefore}
            <em className="font-semibold italic text-[#C9975E]">
              {COPY.heroTitleAccent}
            </em>
            {COPY.heroTitleAfter}
          </h1>

          {/* Subtítulo verbatim */}
          <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.6] font-normal text-[#F5F3EE]/88 sm:mt-6 sm:text-[1.12rem] sm:leading-[1.65]">
            {COPY.heroSubtitle}
          </p>

          {/* CTA principal + nota verbatim */}
          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:gap-3.5">
            <a
              ref={ctaRef}
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-gold inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 text-[0.88rem] font-bold tracking-[0.01em] sm:w-auto sm:gap-2.5 sm:px-8 sm:py-4 sm:text-[1rem]"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 sm:h-5 sm:w-5" />
              <span>{COPY.cta}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[2.4]" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="text-[0.82rem] font-medium text-[#F5F3EE]/82 sm:text-[0.86rem]">
                {COPY.note}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="#vitrine"
                  className="inline-flex items-center gap-1 border-b border-[#B8864F]/55 pb-0.5 text-[0.8rem] font-semibold text-[#C9975E] transition-colors hover:border-[#F5F3EE] hover:text-[#F5F3EE] sm:text-[0.82rem]"
                >
                  <span>Ver antes e depois</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span
                  className="inline-flex items-center rounded-full border border-[#B8864F]/30 bg-[#0F2A23]/55 px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-[0.06em] text-[#F5F3EE]/78 uppercase"
                  aria-label="Atendemos barbearia e estética"
                >
                  Barbearia · Estética
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Cartão de índice editorial no desktop */}
        <aside
          aria-label="Resumo do processo"
          className="hidden max-w-xs shrink-0 rounded-2xl border border-[#B8864F]/30 bg-[#0F2A23]/68 p-5 backdrop-blur-md lg:block"
        >
          <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
            Fluxo semanal
          </p>
          <div className="mt-3.5 flex items-center gap-2 text-[0.82rem] font-semibold text-[#F5F3EE]">
            <span>Foto crua</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#C9975E]" aria-hidden="true" />
            <span>Arte + Legenda</span>
          </div>
          <div className="mt-2 h-px w-full bg-[#B8864F]/25" />
          <div className="mt-2 flex items-center justify-between text-[0.8rem] text-[#F5F3EE]/82">
            <span>Pronto pra postar</span>
            <span className="font-display text-[0.95rem] italic text-[#C9975E]">01 → 03</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
