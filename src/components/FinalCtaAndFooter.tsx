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
        className="relative overflow-hidden border-t border-[#B8864F]/25 bg-[#0F2A23] py-24 sm:py-32"
      >
        <img
          src="/images/craft-tools.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1600}
          height={900}
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-bottom opacity-24"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(15,42,35,0.74) 0%, rgba(15,42,35,0.94) 62%, rgba(18,18,18,0.98) 100%)',
          }}
          aria-hidden="true"
        />
        <div className="editorial-grain absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
          <div className="reveal-item relative rounded-2xl border border-[#B8864F]/45 bg-[#0F2A23]/65 px-6 py-14 text-center backdrop-blur-sm sm:px-14 sm:py-20">
            <span
              className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#B8864F]/22 sm:inset-3.5"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
              <BarberChairEmblem className="h-11 w-11 text-[#C9975E]" />

              <h2
                id="chamada-final-heading"
                className="mt-6 font-display text-[2.05rem] leading-[1.1] font-semibold text-[#F5F3EE] sm:text-[3rem]"
              >
                Quem chega pelo Instagram precisa{' '}
                <span className="italic text-[#C9975E]">encontrar você.</span>
              </h2>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-gold mt-8 inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-3.5 text-[0.82rem] font-bold sm:w-auto sm:gap-2.5 sm:px-9 sm:py-4 sm:text-[0.98rem]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 sm:h-5 sm:w-5" />
                <span>{COPY.cta}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[2.4]" aria-hidden="true" />
              </a>

              <p className="mt-4 text-[0.86rem] font-medium text-[#F5F3EE]/82">
                {COPY.note}
              </p>
              <p className="mt-2.5 text-[0.72rem] font-medium tracking-[0.14em] text-[#F5F3EE]/65 uppercase">
                Entrega da amostra em até 48h úteis
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#B8864F]/20 bg-[#121212] pt-12 pb-28 md:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-center gap-5">
            <span className="h-px flex-1 max-w-[12rem] bg-gradient-to-r from-transparent to-[#B8864F]/55" aria-hidden="true" />
            <BarberChairEmblem className="h-9 w-9 text-[#C9975E]" />
            <span className="h-px flex-1 max-w-[12rem] bg-gradient-to-l from-transparent to-[#B8864F]/55" aria-hidden="true" />
          </div>

          <p className="mt-6 text-center text-[0.84rem] font-medium tracking-[0.03em] text-[#F5F3EE]/78">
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
