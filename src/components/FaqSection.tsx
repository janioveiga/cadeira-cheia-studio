import { FAQ_ITEMS } from '../config/studio';

export function FaqSection() {
  return (
    <section
      id="duvidas"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-[#F5F3EE]/10 bg-[#121212] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
        <div className="reveal-item">
          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#C9975E] uppercase">
            Dúvidas
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-[2rem] leading-[1.12] font-semibold text-[#F5F3EE] sm:text-[2.5rem]"
          >
            Perguntas diretas.
          </h2>
        </div>

        <div className="reveal-item mt-10 divide-y divide-[#F5F3EE]/12 border-y border-[#F5F3EE]/12">
          {FAQ_ITEMS.map((item) => (
            <details key={item.id} className="faq-item">
              <summary className="faq-summary py-5 text-[1rem] leading-[1.45] font-semibold text-[#F5F3EE] transition-colors hover:text-[#C9975E] sm:py-6 sm:text-[1.06rem]">
                <span>{item.question}</span>
              </summary>
              <div className="pb-5 pl-7.5 pr-2 text-[0.94rem] leading-[1.65] text-[#F5F3EE]/78">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
