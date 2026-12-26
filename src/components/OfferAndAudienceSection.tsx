import { COPY } from '../config/studio';

export function OfferAndAudienceSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="scroll-mt-20 bg-[#F5F3EE] py-20 text-[#0F2A23] lg:py-28"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-12 px-5 text-center sm:px-8">
        {/* Bloco 1: O que fazemos */}
        <div className="reveal-item">
          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#8C6130] uppercase">
            O que fazemos
          </p>
          <h2
            id="servicos-heading"
            className="mt-4 font-display text-[1.6rem] leading-[1.3] font-semibold text-[#0F2A23] sm:text-[2.1rem]"
          >
            {COPY.whatWeDo}
          </h2>
        </div>

        {/* Bloco 2: Pra quem é (sem imagem e sem CTA redundante) */}
        <aside className="reveal-item w-full rounded-xl bg-[#173A30] px-7 py-10 text-center text-[#F5F3EE] sm:px-12 sm:py-12">
          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#C9975E] uppercase">
            Pra quem é
          </p>
          <p className="mx-auto mt-3.5 max-w-[34ch] font-display text-[1.35rem] leading-[1.38] font-medium text-[#F5F3EE] sm:text-[1.65rem]">
            {COPY.whoIsItFor}
          </p>
        </aside>
      </div>
    </section>
  );
}
