import { FAQ_ITEMS } from '../config/studio';

export function FaqSection() {
  return (
    <section
      id="duvidas"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#B8864F]/20 bg-[#121212] py-20 sm:py-28"
    >
      <div className="editorial-grain absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
        <div className="reveal-item text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-[#C9975E] uppercase">
            Dúvidas frequentes
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-[2rem] leading-[1.12] font-semibold text-[#F5F3EE] sm:text-[2.65rem]"
          >
            Perguntas diretas,{' '}
            <span className="italic text-[#C9975E]">sem letra miúda.</span>
          </h2>
        </div>

        <div className="reveal-item mt-12 divide-y divide-[#B8864F]/20 border-y border-[#B8864F]/20">
          {FAQ_ITEMS.map((item) => (
            <details key={item.id} className="faq-item group">
              <summary className="faq-summary py-5 text-[1.02rem] leading-[1.45] font-semibold text-[#F5F3EE] transition-colors hover:text-[#C9975E] sm:py-6 sm:text-[1.08rem]">
                <span>{item.question}</span>
              </summary>
              <div className="pb-6 pl-8 pr-2 text-[0.95rem] leading-[1.7] text-[#F5F3EE]/80">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
