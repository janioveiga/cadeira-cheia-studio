import { ArrowUpRight } from 'lucide-react';
import { COPY, STUDIO_CONFIG } from '../config/studio';
import { BarberChairEmblem } from './BarberChairEmblem';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FinalCtaAndFooterProps {
  waUrl: string;
}

export function FinalCtaAndFooter({ waUrl }: FinalCtaAndFooterProps) {
  const footerPrefix = `${STUDIO_CONFIG.brandName} • ${STUDIO_CONFIG.city} · `;

  return (
    <>
      <section
        aria-labelledby="chamada-final-heading"
        className="border-t border-[#F5F3EE]/10 bg-[#0F2A23] py-24 sm:py-32"
      >
        <div className="reveal-item mx-auto flex max-w-2xl flex-col items-center px-5 text-center sm:px-8">
          <BarberChairEmblem className="h-10 w-10 text-[#B8864F]" />

          <h2
            id="chamada-final-heading"
            className="mt-6 text-balance font-display text-[2rem] leading-[1.12] font-semibold text-[#F5F3EE] sm:text-[2.9rem]"
          >
            Quem chega pelo Instagram precisa{' '}
            <em className="italic text-[#C9975E]">encontrar você.</em>
          </h2>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-gold mt-8 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 text-[0.88rem] font-bold sm:w-auto sm:gap-2.5 sm:px-9 sm:py-4 sm:text-[0.96rem]"
          >
            <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 sm:h-5 sm:w-5" />
            <span>{COPY.cta}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[2.2]" aria-hidden="true" />
          </a>

          <p className="mt-4 text-[0.84rem] text-[#F5F3EE]/72">{COPY.note}</p>
        </div>
      </section>

      <footer className="border-t border-[#F5F3EE]/10 bg-[#121212] pt-10 pb-24 md:pb-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-center gap-5">
            <span className="h-px flex-1 max-w-[10rem] bg-[#B8864F]/25" aria-hidden="true" />
            <BarberChairEmblem className="h-8 w-8 text-[#B8864F]" />
            <span className="h-px flex-1 max-w-[10rem] bg-[#B8864F]/25" aria-hidden="true" />
          </div>

          <p className="mt-5 text-center text-[0.82rem] font-medium text-[#F5F3EE]/72">
            {footerPrefix}
            <a
              href={STUDIO_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C9975E] underline decoration-[#B8864F]/45 underline-offset-4 transition-colors hover:text-[#F5F3EE] hover:decoration-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] rounded-sm"
            >
              {STUDIO_CONFIG.instagramHandle}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
