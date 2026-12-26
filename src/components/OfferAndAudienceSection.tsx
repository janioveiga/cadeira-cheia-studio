import { COPY } from '../config/studio';

export function OfferAndAudienceSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="scroll-mt-20 bg-[#F5F3EE] py-20 text-[#0F2A23] lg:py-28"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-12 px-5 text-center sm:px-8">
        <div className="reveal-item">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6130] uppercase">
            O que fazemos
          </p>
          <h2
            id="servicos-heading"
            className="mt-4 font-display text-[1.75rem] leading-[1.28] font-semibold text-[#0F2A23] sm:text-[2.2rem]"
          >
            {COPY.whatWeDo}
          </h2>
        </div>

        <aside className="reveal-item w-full rounded-xl bg-[#173A30] px-7 py-10 text-center text-[#F5F3EE] sm:px-12 sm:py-12">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#C9975E] uppercase">
            Pra quem é
          </p>
          <p className="mx-auto mt-3.5 max-w-[34ch] font-display text-[1.45rem] leading-[1.34] font-medium text-[#F5F3EE] sm:text-[1.75rem]">
            {COPY.whoIsItFor}
          </p>
        </aside>
      </div>
    </section>
  );
}
