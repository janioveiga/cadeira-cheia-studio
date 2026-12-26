import { useState, type CSSProperties } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
} from 'lucide-react';
import { BARBER_SHOWCASE, STUDIO_CONFIG } from '../config/studio';
import { BarberChairEmblem } from './BarberChairEmblem';

const SLIDE_COUNT = 3;

const LEGIBILITY_SCRIM_STYLE: CSSProperties = {
  background:
    'linear-gradient(to top, rgba(15,42,35,0.94) 0%, rgba(15,42,35,0.64) 68%, rgba(15,42,35,0) 100%)',
};

export function PostPreviewSection() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [liked, setLiked] = useState<boolean>(false);
  const [saved, setSaved] = useState<boolean>(false);
  const [captionExpanded, setCaptionExpanded] = useState<boolean>(false);

  const likeCount = BARBER_SHOWCASE.initialLikes + (liked ? 1 : 0);

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + SLIDE_COUNT) % SLIDE_COUNT);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % SLIDE_COUNT);
  };

  return (
    <section
      id="post-pronto"
      aria-labelledby="post-pronto-heading"
      className="scroll-mt-20 border-t border-[#F5F3EE]/10 bg-[#121212] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="reveal-item mx-auto max-w-xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#C9975E] uppercase">
            Resultado final
          </p>
          <h2
            id="post-pronto-heading"
            className="mt-1.5 font-display text-[1.95rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[2.45rem]"
          >
            Como o post fica
          </h2>
        </div>

        <div className="reveal-item mx-auto mt-10 w-full max-w-[390px]">
          <article className="overflow-hidden rounded-xl border border-[#F5F3EE]/12 bg-[#0F2A23]">
            <div className="flex h-[57px] items-center justify-between gap-3 border-b border-[#F5F3EE]/10 px-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B8864F]/55 bg-[#173A30] font-display text-[0.74rem] font-bold text-[#C9975E]"
                  aria-hidden="true"
                >
                  {BARBER_SHOWCASE.monogram}
                </div>
                <p className="truncate text-[0.84rem] font-semibold text-[#F5F3EE]">
                  {BARBER_SHOWCASE.businessName}
                </p>
              </div>
              <span className="shrink-0 text-[0.74rem] font-medium text-[#C9975E]">
                {BARBER_SHOWCASE.handle}
              </span>
            </div>

            <div
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#121212]"
              role="region"
              aria-roledescription="carrossel"
              aria-label={`Prévia de carrossel com 3 slides para ${BARBER_SHOWCASE.businessName}`}
            >
              {slideIndex === 0 && (
                <div className="relative h-full w-full">
                  <img
                    src={BARBER_SHOWCASE.afterImage}
                    alt={`Prévia da capa do carrossel para ${BARBER_SHOWCASE.businessName}`}
                    loading="lazy"
                    width={960}
                    height={1280}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
                    style={LEGIBILITY_SCRIM_STYLE}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-6">
                    <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-[#C9975E] uppercase">
                      {BARBER_SHOWCASE.carouselCover.eyebrow}
                    </p>
                    <p className="mt-1 font-display text-[1.42rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[1.6rem]">
                      {BARBER_SHOWCASE.carouselCover.titleBefore}
                      <span className="italic text-[#C9975E]">
                        {BARBER_SHOWCASE.carouselCover.titleAccent}
                      </span>
                      {BARBER_SHOWCASE.carouselCover.titleAfter}
                    </p>
                    <div className="my-2 h-px w-full bg-[#B8864F]/45" />
                    <p className="truncate text-[0.72rem] font-medium text-[#F5F3EE]/88">
                      {BARBER_SHOWCASE.handle} • {STUDIO_CONFIG.city}
                    </p>
                  </div>
                </div>
              )}

              {slideIndex === 1 && (
                <div className="flex h-full w-full flex-col justify-end bg-[#0F2A23] p-7 sm:p-8">
                  <p className="text-[0.64rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
                    {BARBER_SHOWCASE.slide2.eyebrow}
                  </p>
                  <p className="mt-2.5 font-display text-[1.95rem] leading-[1.06] font-semibold text-[#F5F3EE] sm:text-[2.15rem]">
                    {BARBER_SHOWCASE.slide2.titleBefore}
                    <span className="text-[#C9975E]">
                      {BARBER_SHOWCASE.slide2.titleAccent}
                    </span>
                    {BARBER_SHOWCASE.slide2.titleAfter}
                  </p>
                  <ol className="mt-5 space-y-2.5 text-[0.98rem] font-medium text-[#F5F3EE]/90 sm:text-[1.04rem]">
                    {BARBER_SHOWCASE.slide2.points.map((point, idx) => (
                      <li key={point} className="flex items-baseline gap-2.5">
                        <span className="font-semibold text-[#C9975E] tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 mb-3 h-px w-full bg-[#F5F3EE]/18" />
                  <p className="truncate text-[0.72rem] font-medium text-[#F5F3EE]/72">
                    {BARBER_SHOWCASE.businessName} • {STUDIO_CONFIG.city}
                  </p>
                </div>
              )}

              {slideIndex === 2 && (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#173A30] p-7 text-center sm:p-9">
                  <BarberChairEmblem className="h-9 w-9 text-[#C9975E]" />
                  <p className="mt-4 text-[0.64rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
                    {BARBER_SHOWCASE.slide3.eyebrow}
                  </p>
                  <p className="mt-2 font-display text-[1.82rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[2.05rem]">
                    {BARBER_SHOWCASE.slide3.titleBefore}
                    <span className="italic text-[#C9975E]">
                      {BARBER_SHOWCASE.slide3.titleAccent}
                    </span>
                    {BARBER_SHOWCASE.slide3.titleAfter}
                  </p>
                  <p className="mt-3 max-w-[26ch] text-[0.88rem] leading-[1.55] text-[#F5F3EE]/82">
                    {BARBER_SHOWCASE.slide3.body}
                  </p>
                  <span className="mt-5 inline-block rounded-full border border-[#B8864F] px-5 py-2 text-[0.76rem] font-semibold text-[#C9975E]">
                    {BARBER_SHOWCASE.slide3.ctaLabel}
                  </span>
                  <p className="mt-5 text-[0.72rem] font-medium text-[#F5F3EE]/70">
                    {BARBER_SHOWCASE.handle} • {STUDIO_CONFIG.city}
                  </p>
                </div>
              )}

              <span
                className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#121212]/78 px-2.5 py-1 text-[0.66rem] font-semibold text-[#F5F3EE]"
                aria-live="polite"
              >
                {slideIndex + 1} / {SLIDE_COUNT}
              </span>
            </div>

            <div className="px-4 pt-3 pb-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setLiked((prev) => !prev)}
                    aria-pressed={liked}
                    aria-label={liked ? 'Remover curtida' : 'Curtir prévia'}
                    className="-ml-1.5 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                  >
                    <Heart
                      className={`h-5 w-5 transition-colors ${
                        liked
                          ? 'fill-[#C9975E] text-[#C9975E]'
                          : 'text-[#F5F3EE]/88 hover:text-[#C9975E]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <span className="truncate text-[0.78rem] font-semibold text-[#F5F3EE] tabular-nums">
                    {likeCount} curtidas
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-0.5">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Slide anterior"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#F5F3EE]/78 transition-colors hover:text-[#C9975E] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#C9975E]"
                  >
                    <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>

                  <div
                    className="flex items-center gap-0.5"
                    role="group"
                    aria-label="Indicadores do carrossel"
                  >
                    {[0, 1, 2].map((idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`Ir para o slide ${idx + 1}`}
                        aria-current={slideIndex === idx ? 'true' : undefined}
                        className="flex cursor-pointer items-center justify-center rounded-full p-1.5 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#C9975E]"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all ${
                            slideIndex === idx
                              ? 'w-4 bg-[#B8864F]'
                              : 'w-1.5 bg-[#F5F3EE]/30 hover:bg-[#F5F3EE]/55'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Próximo slide"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#F5F3EE]/78 transition-colors hover:text-[#C9975E] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#C9975E]"
                  >
                    <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSaved((prev) => !prev)}
                  aria-pressed={saved}
                  aria-label={saved ? 'Remover dos salvos' : 'Salvar prévia'}
                  className="-mr-1.5 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                >
                  <Bookmark
                    className={`h-5 w-5 transition-colors ${
                      saved
                        ? 'fill-[#C9975E] text-[#C9975E]'
                        : 'text-[#F5F3EE]/88 hover:text-[#C9975E]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="mt-2 text-[0.82rem] leading-[1.52] text-[#F5F3EE]/84">
                <p className={captionExpanded ? 'whitespace-pre-line' : 'line-clamp-2'}>
                  <span className="mr-1.5 font-semibold text-[#F5F3EE]">
                    {BARBER_SHOWCASE.handle}
                  </span>
                  {BARBER_SHOWCASE.caption}
                </p>
                <button
                  type="button"
                  aria-expanded={captionExpanded}
                  onClick={() => setCaptionExpanded((prev) => !prev)}
                  className="mt-1.5 cursor-pointer rounded-sm text-[0.76rem] font-semibold text-[#C9975E] transition-colors hover:text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                >
                  {captionExpanded ? 'Recolher legenda' : 'Ler legenda completa'}
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
