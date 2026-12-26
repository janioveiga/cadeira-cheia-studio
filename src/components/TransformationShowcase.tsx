import { useState, type CSSProperties } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BARBER_SHOWCASE, STUDIO_CONFIG } from '../config/studio';

const PRESETS = [
  { label: 'Foto crua', value: 100 },
  { label: '50 / 50', value: 50 },
  { label: 'Post pronto', value: 0 },
] as const;

const LEGIBILITY_SCRIM_STYLE: CSSProperties = {
  background:
    'linear-gradient(to top, rgba(15,42,35,0.94) 0%, rgba(15,42,35,0.64) 68%, rgba(15,42,35,0) 100%)',
};

export function TransformationShowcase() {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const comparatorStyle = { '--pos': `${sliderPos}%` } as CSSProperties;

  return (
    <section
      id="vitrine"
      aria-labelledby="vitrine-heading"
      className="scroll-mt-20 border-t border-[#F5F3EE]/10 bg-[#121212] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho centralizado */}
        <div className="reveal-item mx-auto max-w-xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#C9975E] uppercase">
            Na prática
          </p>
          <h2
            id="vitrine-heading"
            className="mt-1.5 font-display text-[1.95rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[2.45rem]"
          >
            Antes e depois
          </h2>
        </div>

        {/* Comparador único centralizado */}
        <div className="reveal-item mx-auto mt-8 w-full max-w-[390px]">
          <div
            className="flex h-11 items-center justify-center gap-4"
            role="group"
            aria-label="Atalhos de comparação"
          >
            {PRESETS.map((preset, idx) => {
              const active = sliderPos === preset.value;
              return (
                <span key={preset.label} className="inline-flex items-center gap-4">
                  {idx > 0 && (
                    <span className="text-[#F5F3EE]/25" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setSliderPos(preset.value)}
                    className={`cursor-pointer border-b pb-0.5 text-[0.78rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] ${
                      active
                        ? 'border-[#C9975E] text-[#C9975E]'
                        : 'border-transparent text-[#F5F3EE]/68 hover:text-[#F5F3EE]'
                    }`}
                  >
                    {preset.label}
                  </button>
                </span>
              );
            })}
          </div>

          <div
            className="relative mt-2 aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#F5F3EE]/12 bg-[#0F2A23] select-none"
            style={comparatorStyle}
          >
            {/* Camada base: Depois */}
            <div className="absolute inset-0">
              <img
                src={BARBER_SHOWCASE.afterImage}
                alt={BARBER_SHOWCASE.afterAlt}
                loading="lazy"
                width={960}
                height={1280}
                className="h-full w-full object-cover object-top"
                draggable={false}
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
                style={LEGIBILITY_SCRIM_STYLE}
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4 pt-6">
                <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-[#C9975E] uppercase">
                  {BARBER_SHOWCASE.comparatorCover.eyebrow}
                </p>
                <p className="mt-1 font-display text-[1.42rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[1.6rem]">
                  {BARBER_SHOWCASE.comparatorCover.titleBefore}
                  <span className="italic text-[#C9975E]">
                    {BARBER_SHOWCASE.comparatorCover.titleAccent}
                  </span>
                  {BARBER_SHOWCASE.comparatorCover.titleAfter}
                </p>
                <div className="my-2 h-px w-full bg-[#B8864F]/45" />
                <p className="truncate text-[0.72rem] font-medium text-[#F5F3EE]/88">
                  {BARBER_SHOWCASE.handle} • {STUDIO_CONFIG.city}
                </p>
              </div>
            </div>

            {/* Camada recortada: Antes */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: 'inset(0 calc(100% - var(--pos)) 0 0)' }}
            >
              <img
                src={BARBER_SHOWCASE.beforeImage}
                alt={BARBER_SHOWCASE.beforeAlt}
                loading="lazy"
                width={960}
                height={1280}
                className="h-full w-full object-cover object-top"
                draggable={false}
              />
            </div>

            <span
              className={`pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-[#121212]/80 px-2.5 py-1 text-[0.64rem] font-semibold tracking-[0.08em] text-[#F5F3EE] uppercase transition-opacity ${
                sliderPos < 14 ? 'opacity-20' : 'opacity-100'
              }`}
            >
              Antes
            </span>
            <span
              className={`pointer-events-none absolute top-3 right-3 z-10 rounded-full bg-[#0F2A23]/88 px-2.5 py-1 text-[0.64rem] font-semibold tracking-[0.08em] text-[#C9975E] uppercase transition-opacity ${
                sliderPos > 86 ? 'opacity-20' : 'opacity-100'
              }`}
            >
              Depois
            </span>

            <div
              className="pointer-events-none absolute inset-y-0 z-20 -ml-px w-[2px] bg-[#B8864F]"
              style={{ left: 'var(--pos)' }}
              aria-hidden="true"
            >
              <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#B8864F] bg-[#0F2A23] text-[#F5F3EE]">
                <MoveHorizontal className="h-4.5 w-4.5 stroke-[2]" />
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Arraste para comparar a foto original com o post pronto"
              aria-valuetext={`${sliderPos}% foto original, ${100 - sliderPos}% post pronto`}
              className="comparator-range"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
