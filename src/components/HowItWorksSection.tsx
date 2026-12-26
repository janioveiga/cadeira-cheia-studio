import { COPY } from '../config/studio';

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="scroll-mt-20 border-t border-[#F5F3EE]/10 bg-[#0F2A23] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="reveal-item">
          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#C9975E] uppercase">
            Como funciona
          </p>
          <h2
            id="como-funciona-heading"
            className="mt-3 font-display text-[2rem] leading-[1.12] font-semibold text-[#F5F3EE] sm:text-[2.6rem]"
          >
            Do registro ao feed.
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-14">
          {COPY.howSteps.map((step) => (
            <li
              key={step.number}
              className="reveal-item border-t border-[#B8864F]/40 pt-6"
            >
              <span className="block font-display text-[1.4rem] font-semibold text-[#B8864F] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-4 font-display text-[1.38rem] leading-[1.22] font-semibold text-[#F5F3EE] sm:text-[1.48rem]">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[30ch] text-[0.95rem] leading-[1.6] text-[#F5F3EE]/76">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
