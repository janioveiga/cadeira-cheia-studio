import { FAQ_ITEMS } from '../config/studio';

export function FaqSection() {
  return (
    <section
      id="duvidas"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-[#F5F3EE]/10 bg-[#121212] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <h2
          id="faq-heading"
          className="reveal-item text-center font-display text-[2rem] leading-[1.12] font-semibold text-[#F5F3EE] sm:text-[2.5rem]"
        >
          Dúvidas
        </h2>

        <div className="reveal-item mt-10 divide-y divide-[#F5F3EE]/12 border-y border-[#F5F3EE]/12">
          {FAQ_ITEMS.map((item) => (
            <details key={item.id} className="faq-item">
              <summary className="faq-summary py-5 text-[1.02rem] leading-[1.45] font-semibold text-[#F5F3EE] transition-colors hover:text-[#C9975E] sm:py-6 sm:text-[1.08rem]">
                <span>{item.question}</span>
              </summary>
              <div className="pb-5 pl-7.5 pr-2 text-[0.96rem] leading-[1.65] text-[#F5F3EE]/85">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
