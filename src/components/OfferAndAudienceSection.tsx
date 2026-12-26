import { ArrowUpRight, Check } from 'lucide-react';
import { AUDIENCE_CHIPS, COPY, SERVICES_INDEX } from '../config/studio';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OfferAndAudienceSectionProps {
  waUrl: string;
}

export function OfferAndAudienceSection({ waUrl }: OfferAndAudienceSectionProps) {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#F5F3EE] py-20 text-[#0F2A23] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: O que fazemos (alto contraste papel editorial) */}
          <div className="reveal-item flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-[#8C6130] uppercase">
                O que fazemos
              </p>
              <h2
                id="servicos-heading"
                className="mt-3 font-display text-[2rem] leading-[1.1] font-semibold text-[#0F2A23] sm:text-[2.75rem]"
              >
                Tudo o que seu perfil precisa para{' '}
                <span className="italic text-[#8C6130]">atrair clientes toda semana.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-[1rem] leading-[1.68] font-medium text-[#1F3A32] sm:text-[1.06rem]">
                {COPY.whatWeDo}
              </p>
            </div>

            {/* Índice editorial numerado de 01 a 05 */}
            <ol className="mt-10 divide-y divide-[#0F2A23]/15 border-y border-[#0F2A23]/15">
              {SERVICES_INDEX.map((service) => (
                <li
                  key={service.number}
                  className="group flex flex-col gap-1.5 py-4.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-5"
                >
                  <div className="flex min-w-0 items-baseline gap-4 sm:flex-1 sm:pr-2">
                    <span className="shrink-0 font-display text-[1.15rem] font-semibold text-[#8C6130] tabular-nums">
                      {service.number}
                    </span>
                    <span className="text-pretty font-display text-[1.2rem] leading-[1.25] font-semibold text-[#0F2A23] transition-colors group-hover:text-[#8C6130] sm:text-[1.3rem]">
                      {service.label}
                    </span>
                  </div>
                  <p className="pl-9 text-pretty text-[0.86rem] leading-[1.55] text-[#2A3E38] sm:w-[16.5rem] sm:shrink-0 sm:pl-0 sm:text-right lg:w-[17.5rem]">
                    {service.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Coluna Direita: Monólito escuro verde profundo — Pra quem é */}
          <aside className="reveal-item relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-2xl bg-[#0F2A23] p-8 text-[#F5F3EE] shadow-[0_30px_70px_-28px_rgba(15,42,35,0.65)] sm:p-10 lg:col-span-5">
            <img
              src="/images/craft-tools.webp"
              alt="Tesouras profissionais de barbearia, navalha com cabo de madeira e máquina preta sobre mármore escuro"
              loading="lazy"
              width={1600}
              height={900}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-38"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(15,42,35,0.88) 0%, rgba(15,42,35,0.72) 45%, rgba(15,42,35,0.94) 100%)',
              }}
              aria-hidden="true"
            />
            {/* Moldura interna dourada */}
            <div
              className="pointer-events-none absolute inset-4 rounded-xl border border-[#B8864F]/35 sm:inset-5"
              aria-hidden="true"
            />

            <div className="relative z-10 p-2">
              <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-[#C9975E] uppercase">
                Pra quem é
              </p>
              <h3 className="mt-3 font-display text-[1.95rem] leading-[1.12] font-semibold text-[#F5F3EE] sm:text-[2.25rem]">
                Feito para negócios locais que{' '}
                <span className="italic text-[#C9975E]">levam imagem a sério.</span>
              </h3>
              <p className="mt-5 text-[0.98rem] leading-[1.7] text-[#F5F3EE]/88">
                {COPY.whoIsItFor}
              </p>

              <ul className="mt-7 flex flex-wrap gap-2.5">
                {AUDIENCE_CHIPS.map((chip) => (
                  <li
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9975E]/45 bg-[#173A30]/82 px-3.5 py-1.5 text-[0.76rem] font-semibold text-[#F5F3EE] backdrop-blur-sm"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#C9975E]" aria-hidden="true" />
                    <span>{chip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-10 p-2">
              <div className="mb-5 h-px w-full bg-[#B8864F]/35" />
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[0.9rem] font-bold text-[#C9975E] transition-colors hover:text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] rounded-sm"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                <span>{COPY.cta}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
