import { Camera, Send, Sparkles } from 'lucide-react';
import { COPY } from '../config/studio';

const STEP_ICONS = [Camera, Sparkles, Send] as const;

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#B8864F]/20 bg-[#0F2A23] py-20 sm:py-28"
    >
      <div className="editorial-grain absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="reveal-item mx-auto max-w-2xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-[#C9975E] uppercase">
            Como funciona
          </p>
          <h2
            id="como-funciona-heading"
            className="mt-3 font-display text-[2rem] leading-[1.12] font-semibold text-[#F5F3EE] sm:text-[2.75rem]"
          >
            Do celular ao feed,{' '}
            <span className="italic text-[#C9975E]">sem travar sua agenda.</span>
          </h2>
          <p className="mt-4 text-[0.98rem] leading-[1.65] text-[#F5F3EE]/80 sm:text-[1.05rem]">
            Um processo direto, feito para quem passa o dia na cadeira e não pode virar social media à noite.
          </p>
        </div>

        <div className="relative mt-14 sm:mt-16">
          {/* Linha de progresso dourada conectando os 3 passos no desktop */}
          <div
            className="pointer-events-none absolute top-[3.1rem] right-[14%] left-[14%] hidden h-px bg-gradient-to-r from-[#B8864F]/10 via-[#C9975E]/65 to-[#B8864F]/10 lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {COPY.howSteps.map((step, index) => {
              const Icon = STEP_ICONS[index] ?? Sparkles;
              return (
                <article
                  key={step.number}
                  className="reveal-item group relative flex flex-col overflow-hidden rounded-2xl border border-[#B8864F]/25 bg-[#173A30] p-7 transition-colors duration-300 hover:border-[#C9975E]/55 sm:p-8"
                >
                  {/* Numeral editorial em marca d'água */}
                  <span
                    className="pointer-events-none absolute top-3 right-5 font-display text-[4.5rem] leading-none font-bold text-[#B8864F]/10 select-none sm:text-[5.25rem]"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <div className="relative z-10 flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9975E]/50 bg-[#0F2A23] text-[#C9975E] shadow-[0_0_24px_-6px_rgba(184,134,79,0.5)]">
                      <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <span className="text-[0.72rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
                      Passo {step.number}
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-6 text-balance font-display text-[1.45rem] leading-[1.2] font-semibold text-[#F5F3EE] sm:text-[1.55rem] lg:min-h-[3.75rem]">
                    {step.title}
                  </h3>

                  <div className="relative z-10 my-4 h-px w-12 bg-[#B8864F]/55 transition-all duration-300 group-hover:w-20" />

                  <p className="relative z-10 text-[0.95rem] leading-[1.68] text-[#F5F3EE]/82">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
