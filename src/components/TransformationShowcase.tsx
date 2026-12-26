import { useMemo, useState, type CSSProperties } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MoveHorizontal,
  X,
} from 'lucide-react';
import {
  NICHE_SHOWCASES,
  STUDIO_CONFIG,
  type NicheId,
  type NormalizedBusiness,
} from '../config/studio';
import { BarberChairEmblem } from './BarberChairEmblem';

interface TransformationShowcaseProps {
  niche: NicheId;
  onNicheChange: (niche: NicheId) => void;
  businessInput: string;
  onBusinessInputChange: (value: string) => void;
  normalizedBusiness: NormalizedBusiness | null;
}

const SLIDE_COUNT = 3;

const PRESETS = [
  { label: 'Foto crua', value: 100 },
  { label: '50 / 50', value: 50 },
  { label: 'Post pronto', value: 0 },
] as const;

const LEGIBILITY_SCRIM_STYLE: CSSProperties = {
  background:
    'linear-gradient(to top, rgba(15,42,35,0.94) 0%, rgba(15,42,35,0.64) 68%, rgba(15,42,35,0) 100%)',
};

function getMonogram(displayName: string): string {
  const trimmed = displayName.trim();
  if (!trimmed.includes(' ')) {
    return '@';
  }
  const words = trimmed
    .replace(/[^a-zA-ZÀ-ÿ0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length < 2) return '@';
  return `${words[0][0] ?? ''}${words[1][0] ?? ''}`.toUpperCase();
}

export function TransformationShowcase({
  niche,
  onNicheChange,
  businessInput,
  onBusinessInputChange,
  normalizedBusiness,
}: TransformationShowcaseProps) {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [likedByNiche, setLikedByNiche] = useState<Record<NicheId, boolean>>({
    barbearia: false,
    estetica: false,
  });
  const [savedByNiche, setSavedByNiche] = useState<Record<NicheId, boolean>>({
    barbearia: false,
    estetica: false,
  });
  const [captionExpanded, setCaptionExpanded] = useState<boolean>(false);

  const showcase = NICHE_SHOWCASES[niche];
  const activeBusiness = normalizedBusiness ?? showcase.defaultBusiness;
  const isCustomPreview = normalizedBusiness !== null;

  const caption = useMemo(
    () => showcase.buildCaption(activeBusiness),
    [showcase, activeBusiness],
  );

  const isLiked = likedByNiche[niche];
  const isSaved = savedByNiche[niche];
  const likeCount = showcase.initialLikes + (isLiked ? 1 : 0);
  const monogram = getMonogram(activeBusiness.displayName);

  const handleSelectNiche = (next: NicheId) => {
    if (next === niche) return;
    onNicheChange(next);
    setSlideIndex(0);
    setCaptionExpanded(false);
  };

  const handleBusinessChange = (raw: string) => {
    onBusinessInputChange(raw.replace(/^[\s@]+/, ''));
  };

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + SLIDE_COUNT) % SLIDE_COUNT);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % SLIDE_COUNT);
  };

  const comparatorStyle = { '--pos': `${sliderPos}%` } as CSSProperties;

  return (
    <section
      id="vitrine"
      aria-labelledby="vitrine-heading"
      className="scroll-mt-20 border-t border-[#F5F3EE]/10 bg-[#121212] py-14 lg:py-16"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho enxuto */}
        <div className="reveal-item">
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

        {/* Barra minimalista: abas underline + input @ discreto */}
        <div className="reveal-item mt-6 flex flex-col gap-5 border-b border-[#F5F3EE]/12 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div
            role="tablist"
            aria-label="Escolha o segmento da vitrine"
            className="flex items-center gap-7 border-b border-[#F5F3EE]/12 sm:border-b-0"
          >
            {(['barbearia', 'estetica'] as const).map((id) => {
              const active = niche === id;
              return (
                <button
                  key={id}
                  id={`tab-${id}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls="vitrine-panel"
                  onClick={() => handleSelectNiche(id)}
                  className={`-mb-px cursor-pointer border-b-2 pb-3 text-[0.92rem] font-semibold transition-colors sm:-mb-[17px] sm:pb-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] ${
                    active
                      ? 'border-[#B8864F] text-[#F5F3EE]'
                      : 'border-transparent text-[#F5F3EE]/58 hover:text-[#F5F3EE]/88'
                  }`}
                >
                  {NICHE_SHOWCASES[id].label}
                </button>
              );
            })}
          </div>

          <div className="w-full sm:max-w-xs">
            <label htmlFor="preview-handle-input" className="sr-only">
              Seu Instagram (opcional)
            </label>
            <div className="relative flex items-center border-b border-[#F5F3EE]/25 pb-1.5 transition-colors focus-within:border-[#B8864F]">
              <span
                className="pointer-events-none text-[0.9rem] font-semibold text-[#B8864F]"
                aria-hidden="true"
              >
                @
              </span>
              <input
                id="preview-handle-input"
                type="text"
                inputMode="text"
                autoComplete="off"
                spellCheck={false}
                maxLength={48}
                value={businessInput}
                onChange={(e) => handleBusinessChange(e.target.value)}
                placeholder="Seu Instagram (opcional)"
                className="w-full bg-transparent pr-8 pl-1.5 text-[0.88rem] font-medium text-[#F5F3EE] placeholder:text-[#F5F3EE]/52 focus:outline-none"
              />
              {businessInput && (
                <button
                  type="button"
                  onClick={() => onBusinessInputChange('')}
                  aria-label="Limpar prévia personalizada"
                  className="absolute right-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#F5F3EE]/70 transition-colors hover:text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            {isCustomPreview && (
              <p className="mt-1.5 truncate text-[0.74rem] font-medium text-[#C9975E]">
                Prévia com {activeBusiness.handle}
              </p>
            )}
          </div>
        </div>

        {/* Grade de duas colunas com horizontes 4:5 alinhados */}
        <div
          id="vitrine-panel"
          role="tabpanel"
          aria-labelledby={`tab-${niche}`}
          className="mt-7 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12"
        >
          {/* Esquerda: Presets alinhados à altura do cabeçalho do card direito + Comparador 4:5 */}
          <div className="reveal-item mx-auto w-full max-w-[390px]">
            <div
              className="flex h-11 items-center justify-center gap-3 lg:h-[58px] lg:justify-start"
              role="group"
              aria-label="Atalhos de comparação"
            >
              {PRESETS.map((preset, idx) => {
                const active = sliderPos === preset.value;
                return (
                  <span key={preset.label} className="inline-flex items-center gap-3">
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
              className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#F5F3EE]/12 bg-[#0F2A23] select-none"
              style={comparatorStyle}
            >
              {/* Camada base: Depois */}
              <div className="absolute inset-0">
                <img
                  src={showcase.afterImage}
                  alt={showcase.afterAlt}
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
                    {showcase.cover.eyebrow}
                  </p>
                  <p className="mt-1 font-display text-[1.42rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[1.6rem]">
                    {showcase.cover.titleBefore}
                    <span className="italic text-[#C9975E]">{showcase.cover.titleAccent}</span>
                    {showcase.cover.titleAfter}
                  </p>
                  <div className="my-2 h-px w-full bg-[#B8864F]/45" />
                  <p className="truncate text-[0.72rem] font-medium text-[#F5F3EE]/88">
                    {activeBusiness.handle} • {STUDIO_CONFIG.city}
                  </p>
                </div>
              </div>

              {/* Camada recortada: Antes */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ clipPath: 'inset(0 calc(100% - var(--pos)) 0 0)' }}
              >
                <img
                  src={showcase.beforeImage}
                  alt={showcase.beforeAlt}
                  loading="lazy"
                  width={960}
                  height={1280}
                  className="h-full w-full object-cover object-top"
                  draggable={false}
                />
              </div>

              {/* Rótulos curtos sem colisão em qualquer viewport */}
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

              {/* Linha divisória sólida e puxador plano */}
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

          {/* Direita: Carrossel plano do Instagram com controles fora do palco 4:5 */}
          <div className="reveal-item mx-auto w-full max-w-[390px]">
            <article className="overflow-hidden rounded-xl border border-[#F5F3EE]/12 bg-[#0F2A23]">
              {/* Cabeçalho compacto de 57px (+1px border = 58px alinhado ao bar esquerdo) */}
              <div className="flex h-[57px] items-center justify-between gap-3 border-b border-[#F5F3EE]/10 px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B8864F]/55 bg-[#173A30] font-display font-bold text-[#C9975E] ${
                      monogram === '@' ? 'text-[0.95rem] leading-none' : 'text-[0.74rem]'
                    }`}
                    aria-hidden="true"
                  >
                    {monogram}
                  </div>
                  <p className="truncate text-[0.84rem] font-semibold text-[#F5F3EE]">
                    {activeBusiness.displayName}
                  </p>
                </div>
                <span className="max-w-[8.5rem] shrink-0 truncate text-[0.74rem] font-medium text-[#C9975E]">
                  {activeBusiness.handle}
                </span>
              </div>

              {/* Palco limpo 4:5 sem setas sobrepostas */}
              <div
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#121212]"
                role="region"
                aria-roledescription="carrossel"
                aria-label={`Prévia de carrossel com 3 slides para ${activeBusiness.displayName}`}
              >
                {slideIndex === 0 && (
                  <div className="relative h-full w-full">
                    <img
                      src={showcase.afterImage}
                      alt={`Prévia da capa do carrossel para ${activeBusiness.displayName}`}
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
                        {showcase.cover.eyebrow}
                      </p>
                      <p className="mt-1 font-display text-[1.42rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[1.6rem]">
                        {showcase.cover.titleBefore}
                        <span className="italic text-[#C9975E]">
                          {showcase.cover.titleAccent}
                        </span>
                        {showcase.cover.titleAfter}
                      </p>
                      <div className="my-2 h-px w-full bg-[#B8864F]/45" />
                      <p className="truncate text-[0.72rem] font-medium text-[#F5F3EE]/88">
                        {activeBusiness.handle} • {STUDIO_CONFIG.city}
                      </p>
                    </div>
                  </div>
                )}

                {slideIndex === 1 && (
                  <div className="flex h-full w-full flex-col justify-end bg-[#0F2A23] p-7 sm:p-8">
                    <p className="text-[0.64rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
                      {showcase.slide2.eyebrow}
                    </p>
                    <p className="mt-2.5 font-display text-[1.95rem] leading-[1.06] font-semibold text-[#F5F3EE] sm:text-[2.15rem]">
                      {showcase.slide2.titleBefore}
                      <span className="text-[#C9975E]">
                        {showcase.slide2.titleAccent}
                      </span>
                      {showcase.slide2.titleAfter}
                    </p>
                    <ol className="mt-5 space-y-2.5 text-[0.98rem] font-medium text-[#F5F3EE]/90 sm:text-[1.04rem]">
                      {showcase.slide2.points.map((point, idx) => (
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
                      {activeBusiness.displayName} • {STUDIO_CONFIG.city}
                    </p>
                  </div>
                )}

                {slideIndex === 2 && (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#173A30] p-7 text-center sm:p-9">
                    <BarberChairEmblem className="h-9 w-9 text-[#C9975E]" />
                    <p className="mt-4 text-[0.64rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
                      {showcase.slide3.eyebrow}
                    </p>
                    <p className="mt-2 font-display text-[1.82rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[2.05rem]">
                      {showcase.slide3.titleBefore}
                      <span className="italic text-[#C9975E]">
                        {showcase.slide3.titleAccent}
                      </span>
                      {showcase.slide3.titleAfter}
                    </p>
                    <p className="mt-3 max-w-[26ch] text-[0.88rem] leading-[1.55] text-[#F5F3EE]/82">
                      {showcase.slide3.body}
                    </p>
                    <span className="mt-5 inline-block rounded-full border border-[#B8864F] px-5 py-2 text-[0.76rem] font-semibold text-[#C9975E]">
                      {showcase.slide3.ctaLabel}
                    </span>
                    <p className="mt-5 text-[0.72rem] font-medium text-[#F5F3EE]/70">
                      {activeBusiness.handle} • {STUDIO_CONFIG.city}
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

              {/* Barra de ações com navegação < • • • > fora da foto */}
              <div className="px-4 pt-3 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setLikedByNiche((prev) => ({ ...prev, [niche]: !prev[niche] }))
                      }
                      aria-pressed={isLiked}
                      aria-label={isLiked ? 'Remover curtida' : 'Curtir prévia'}
                      className="-ml-1.5 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                    >
                      <Heart
                        className={`h-5 w-5 transition-colors ${
                          isLiked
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

                  {/* Controles < • • • > */}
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
                    onClick={() =>
                      setSavedByNiche((prev) => ({ ...prev, [niche]: !prev[niche] }))
                    }
                    aria-pressed={isSaved}
                    aria-label={isSaved ? 'Remover dos salvos' : 'Salvar prévia'}
                    className="-mr-1.5 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                  >
                    <Bookmark
                      className={`h-5 w-5 transition-colors ${
                        isSaved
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
                      {activeBusiness.handle}
                    </span>
                    {caption}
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
      </div>
    </section>
  );
}
