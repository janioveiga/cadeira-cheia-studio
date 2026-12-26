import { COPY } from '../config/studio';

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="scroll-mt-20 border-t border-[#F5F3EE]/10 bg-[#0F2A23] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <h2
          id="como-funciona-heading"
          className="reveal-item text-center font-display text-[2rem] leading-[1.12] font-semibold text-[#F5F3EE] sm:text-[2.5rem]"
        >
          Como funciona
        </h2>

        <ol className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-10 text-center md:grid-cols-3 lg:gap-12">
          {COPY.howSteps.map((step) => (
            <li key={step.title} className="reveal-item">
              <div className="mx-auto h-px w-10 bg-[#B8864F]" aria-hidden="true" />
              <h3 className="mt-5 font-display text-[1.35rem] leading-[1.24] font-semibold text-[#F5F3EE] sm:text-[1.42rem]">
                {step.title}
              </h3>
              <p className="mx-auto mt-2.5 max-w-[28ch] text-[0.94rem] leading-[1.6] text-[#F5F3EE]/76">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
