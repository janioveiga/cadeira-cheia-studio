import { ArrowRight } from 'lucide-react';
import { COPY, SERVICES_INDEX } from '../config/studio';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OfferAndAudienceSectionProps {
  waUrl: string;
}

export function OfferAndAudienceSection({ waUrl }: OfferAndAudienceSectionProps) {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="scroll-mt-20 bg-[#F5F3EE] py-24 text-[#0F2A23] lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Esquerda: O que fazemos + índice numerado limpo */}
          <div className="reveal-item lg:col-span-7">
            <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#8C6130] uppercase">
              O que fazemos
            </p>
            <h2
              id="servicos-heading"
              className="mt-4 max-w-[26ch] font-display text-[1.7rem] leading-[1.24] font-semibold text-[#0F2A23] sm:text-[2.15rem]"
            >
              {COPY.whatWeDo}
            </h2>

            <ol className="mt-10 divide-y divide-[#0F2A23]/12 border-y border-[#0F2A23]/12">
              {SERVICES_INDEX.map((service) => (
                <li
                  key={service.number}
                  className="flex items-baseline gap-5 py-4.5 sm:py-5"
                >
                  <span className="shrink-0 font-display text-[1.1rem] font-semibold text-[#8C6130] tabular-nums">
                    {service.number}
                  </span>
                  <span className="font-display text-[1.22rem] leading-[1.28] font-medium text-[#0F2A23] sm:text-[1.35rem]">
                    {service.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Direita: Card editorial plano Pra quem é */}
          <aside className="reveal-item overflow-hidden rounded-xl bg-[#173A30] text-[#F5F3EE] lg:col-span-5">
            <img
              src="/images/craft-tools.webp"
              alt="Tesouras profissionais de barbearia, navalha com cabo de madeira e máquina preta sobre mármore escuro"
              loading="lazy"
              width={1600}
              height={900}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-7 sm:p-8">
              <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#C9975E] uppercase">
                Pra quem é
              </p>
              <p className="mt-3.5 font-display text-[1.35rem] leading-[1.35] font-medium text-[#F5F3EE] sm:text-[1.55rem]">
                {COPY.whoIsItFor}
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-[#C9975E] transition-colors hover:text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] rounded-sm"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{COPY.cta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
