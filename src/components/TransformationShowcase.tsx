import { useMemo, useState, type CSSProperties } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  MoveHorizontal,
  Send,
  X,
} from 'lucide-react';
import {
  COPY,
  NICHE_SHOWCASES,
  STUDIO_CONFIG,
  type NicheId,
  type NormalizedBusiness,
} from '../config/studio';
import { BarberChairEmblem } from './BarberChairEmblem';
import { WhatsAppIcon } from './WhatsAppIcon';

interface TransformationShowcaseProps {
  niche: NicheId;
  onNicheChange: (niche: NicheId) => void;
  businessInput: string;
  onBusinessInputChange: (value: string) => void;
  normalizedBusiness: NormalizedBusiness | null;
  waUrl: string;
}

const SLIDE_COUNT = 3;

const PRESETS = [
  { label: 'Foto crua', value: 100 },
  { label: '50 / 50', value: 50 },
  { label: 'Post pronto', value: 0 },
] as const;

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
  if (words.length === 0) return 'CC';
  if (words.length === 1) return '@';
  return `${words[0][0] ?? ''}${words[1][0] ?? ''}`.toUpperCase();
}

export function TransformationShowcase({
  niche,
  onNicheChange,
  businessInput,
  onBusinessInputChange,
  normalizedBusiness,
  waUrl,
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
    // Evita "@ @usuario" junto ao prefixo fixo dourado e limpa espaços iniciais em colagens.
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
      className="relative scroll-mt-20 overflow-hidden border-t border-[#B8864F]/20 bg-[#121212] py-14 sm:py-16 lg:py-20"
    >
      {/* Brilho radial sutil para palco escuro */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[28rem] w-[58rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(184,134,79,0.28) 0%, rgba(15,42,35,0.2) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />
      <div className="editorial-grain absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho da seção */}
        <div className="reveal-item mx-auto max-w-2xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-[#C9975E] uppercase">
            Vitrine interativa
          </p>
          <h2
            id="vitrine-heading"
            className="mt-2 font-display text-[1.95rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[2.55rem]"
          >
            Veja a transformação{' '}
            <span className="italic text-[#C9975E]">na prática</span>
          </h2>
          <p className="mt-2.5 text-[0.94rem] leading-[1.58] text-[#F5F3EE]/82 sm:text-[1rem]">
            Arraste o comparador entre a foto comum de celular e o post pronto — ou teste com o{' '}
            <span className="font-semibold text-[#F5F3EE]">@</span> do seu negócio.
          </p>
        </div>

        {/* Barra de controles: abas de nicho + prévia ao vivo com @ */}
        <div className="reveal-item mx-auto mt-6 flex max-w-5xl flex-col items-stretch justify-between gap-3.5 rounded-2xl border border-[#B8864F]/25 bg-[#0F2A23]/65 p-3.5 backdrop-blur-sm sm:p-4 lg:flex-row lg:items-center">
          {/* Abas segmentadas de nicho */}
          <div
            role="tablist"
            aria-label="Escolha o segmento da vitrine"
            className="inline-flex rounded-full border border-[#B8864F]/30 bg-[#121212]/80 p-1"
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
                  className={`flex-1 rounded-full px-5 py-2 text-[0.84rem] font-bold tracking-[0.02em] transition-all sm:flex-none sm:px-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E] ${
                    active
                      ? 'bg-[#C9975E] text-[#0F2A23] shadow-[0_6px_20px_-6px_rgba(201,151,94,0.65)]'
                      : 'text-[#F5F3EE]/80 hover:text-[#F5F3EE]'
                  }`}
                >
                  {NICHE_SHOWCASES[id].label}
                </button>
              );
            })}
          </div>

          {/* Input opcional de prévia ao vivo */}
          <div className="flex flex-1 flex-col gap-1.5 lg:max-w-md">
            <label htmlFor="preview-handle-input" className="sr-only">
              Seu @ no Instagram (opcional)
            </label>
            <div className="relative flex items-center rounded-full border border-[#B8864F]/35 bg-[#0F2A23] transition-colors focus-within:border-[#C9975E]">
              <span
                className="pointer-events-none pl-4 text-[0.95rem] font-bold text-[#C9975E]"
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
                placeholder="Seu @ no Instagram (opcional)"
                className="w-full bg-transparent py-2 pr-10 pl-2 text-[0.86rem] font-medium text-[#F5F3EE] placeholder:text-[#F5F3EE]/60 focus:outline-none"
              />
              {businessInput && (
                <button
                  type="button"
                  onClick={() => onBusinessInputChange('')}
                  aria-label="Limpar prévia personalizada"
                  className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full text-[#F5F3EE]/78 transition-colors hover:bg-[#173A30] hover:text-[#F5F3EE] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="flex items-start gap-2 px-2 text-[0.74rem] leading-[1.35] sm:items-center">
              <span
                className={`mt-1 h-2 w-2 shrink-0 rounded-full transition-colors sm:mt-0 ${
                  isCustomPreview
                    ? 'bg-[#C9975E] shadow-[0_0_8px_rgba(201,151,94,0.85)]'
                    : 'bg-[#F5F3EE]/40'
                }`}
                aria-hidden="true"
              />
              <span className={isCustomPreview ? 'font-semibold text-[#C9975E]' : 'text-[#F5F3EE]/70'}>
                {isCustomPreview
                  ? `Prévia personalizada com ${activeBusiness.handle}`
                  : `Exemplo ativo: ${showcase.defaultBusiness.handle} · digite seu @ para personalizar`}
              </span>
            </div>
          </div>
        </div>

        {/* Grade principal: Comparador Antes/Depois + Carrossel Instagram */}
        <div
          id="vitrine-panel"
          role="tabpanel"
          aria-labelledby={`tab-${niche}`}
          className="mx-auto mt-6 grid max-w-5xl grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10"
        >
          {/* Coluna Esquerda: Comparador Antes / Depois */}
          <div className="reveal-item mx-auto w-full max-w-[445px] lg:max-w-[465px]">
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="text-[0.7rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
                Comparador Antes → Depois
              </span>
              <span className="text-[0.74rem] font-medium text-[#F5F3EE]/72">
                {showcase.categoryTag}
              </span>
            </div>

            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#B8864F]/35 bg-[#0F2A23] shadow-[0_28px_72px_-26px_rgba(0,0,0,0.9)] select-none"
              style={comparatorStyle}
            >
              {/* Camada base: DEPOIS (foto editorial + overlay tipográfico HTML) */}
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
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,42,35,0.12) 0%, rgba(15,42,35,0.08) 42%, rgba(15,42,35,0.78) 76%, rgba(15,42,35,0.95) 100%)',
                  }}
                  aria-hidden="true"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[0.64rem] font-semibold tracking-[0.22em] text-[#C9975E] uppercase sm:text-[0.68rem]">
                    {showcase.cover.eyebrow}
                  </p>
                  <p className="mt-1.5 font-display text-[1.58rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[2rem]">
                    {showcase.cover.titleBefore}
                    <span className="italic text-[#C9975E]">{showcase.cover.titleAccent}</span>
                    {showcase.cover.titleAfter}
                  </p>
                  <div className="my-2.5 h-px w-full bg-[#B8864F]/45" />
                  <p className="truncate text-[0.72rem] font-medium tracking-[0.04em] text-[#F5F3EE]/88 sm:text-[0.76rem]">
                    {activeBusiness.handle} • {STUDIO_CONFIG.city}
                  </p>
                </div>
              </div>

              {/* Camada recortada: ANTES (foto casual no celular) */}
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
                {/* Vinheta discreta e ticks de visor de câmera de celular */}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/25"
                  aria-hidden="true"
                />
                <div className="absolute inset-4 sm:inset-5" aria-hidden="true">
                  <span className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#F5F3EE]/60" />
                  <span className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#F5F3EE]/60" />
                  <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#F5F3EE]/60" />
                  <span className="absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2 border-[#F5F3EE]/60" />
                </div>
              </div>

              {/* Selo ANTES (curto em <sm para nunca colidir em 390px) */}
              <div
                className={`pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-[#F5F3EE]/35 bg-[#121212]/78 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.08em] text-[#F5F3EE] uppercase backdrop-blur-sm transition-opacity sm:top-4 sm:left-4 sm:px-3 sm:text-[0.68rem] ${
                  sliderPos < 14 ? 'opacity-25' : 'opacity-100'
                }`}
              >
                ANTES<span className="hidden sm:inline"> · Foto no celular</span>
              </div>

              {/* Selo DEPOIS (curto em <sm para nunca colidir em 390px) */}
              <div
                className={`pointer-events-none absolute top-3 right-3 z-10 rounded-full border border-[#C9975E]/60 bg-[#0F2A23]/84 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.08em] text-[#C9975E] uppercase backdrop-blur-sm transition-opacity sm:top-4 sm:right-4 sm:px-3 sm:text-[0.68rem] ${
                  sliderPos > 86 ? 'opacity-25' : 'opacity-100'
                }`}
              >
                DEPOIS<span className="hidden sm:inline"> · Pronto pra postar</span>
              </div>

              {/* Linha divisória e puxador circular dourado */}
              <div
                className="pointer-events-none absolute inset-y-0 z-20 -ml-px w-[2px] bg-[#C9975E] shadow-[0_0_16px_rgba(201,151,94,0.85)]"
                style={{ left: 'var(--pos)' }}
                aria-hidden="true"
              >
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#C9975E] bg-[#0F2A23]/92 text-[#F5F3EE] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
                  <MoveHorizontal className="h-5 w-5 stroke-[2]" />
                </div>
              </div>

              {/* Range input nativo acessível cobrindo toda a área para toque e teclado */}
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

            {/* Atalhos rápidos do comparador */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5" role="group" aria-label="Atalhos de comparação">
                {PRESETS.map((preset) => {
                  const active = sliderPos === preset.value;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSliderPos(preset.value)}
                      className={`rounded-full border px-3 py-1.5 text-[0.74rem] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E] sm:px-3.5 ${
                        active
                          ? 'border-[#C9975E] bg-[#C9975E]/16 text-[#C9975E]'
                          : 'border-[#B8864F]/25 bg-transparent text-[#F5F3EE]/78 hover:border-[#B8864F]/55 hover:text-[#F5F3EE]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-[0.74rem] text-[#F5F3EE]/70">
                Arraste ou use as setas ← →
              </span>
            </div>
          </div>

          {/* Coluna Direita: Mockup interativo de carrossel do Instagram */}
          <div className="reveal-item mx-auto w-full max-w-[445px] lg:max-w-[465px]">
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="text-[0.7rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
                Carrossel &amp; legenda prontos
              </span>
              <span className="rounded-full border border-[#B8864F]/30 bg-[#0F2A23]/80 px-2.5 py-0.5 text-[0.66rem] font-semibold text-[#C9975E]">
                Prévia interativa
              </span>
            </div>

            <article className="overflow-hidden rounded-2xl border border-[#B8864F]/30 bg-[#0F2A23] shadow-[0_28px_72px_-26px_rgba(0,0,0,0.9)]">
              {/* Cabeçalho estilo Instagram */}
              <div className="flex items-center justify-between gap-3 border-b border-[#B8864F]/18 px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9975E]/70 bg-[#173A30] font-display font-bold text-[#C9975E] ${
                      monogram === '@' ? 'text-[1.05rem] leading-none' : 'text-[0.82rem] tracking-[0.04em]'
                    }`}
                    aria-hidden="true"
                  >
                    {monogram}
                  </div>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[0.86rem] font-bold text-[#F5F3EE]">
                      {activeBusiness.displayName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-[0.72rem] text-[#F5F3EE]/72">
                      <MapPin className="h-3 w-3 shrink-0 text-[#C9975E]" aria-hidden="true" />
                      <span>{STUDIO_CONFIG.city}</span>
                    </p>
                  </div>
                </div>
                <span className="max-w-[9.5rem] shrink-0 truncate text-[0.72rem] font-semibold text-[#C9975E]">
                  {activeBusiness.handle}
                </span>
              </div>

              {/* Palco do carrossel 4:5 */}
              <div
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#121212]"
                role="region"
                aria-roledescription="carrossel"
                aria-label={`Prévia de carrossel com 3 slides para ${activeBusiness.displayName}`}
              >
                {/* Slide 1: Capa editorial */}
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
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(15,42,35,0.2) 0%, rgba(15,42,35,0.08) 40%, rgba(15,42,35,0.8) 76%, rgba(15,42,35,0.96) 100%)',
                      }}
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                      <p className="text-[0.64rem] font-semibold tracking-[0.22em] text-[#C9975E] uppercase">
                        {showcase.cover.eyebrow}
                      </p>
                      <p className="mt-1.5 font-display text-[1.68rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[2.05rem]">
                        {showcase.cover.titleBefore}
                        <span className="italic text-[#C9975E]">
                          {showcase.cover.titleAccent}
                        </span>
                        {showcase.cover.titleAfter}
                      </p>
                      <div className="my-3 h-px w-full bg-[#B8864F]/45" />
                      <div className="flex items-center justify-between gap-2 text-[0.72rem] text-[#F5F3EE]/88">
                        <span className="truncate font-medium">
                          {activeBusiness.handle} • {STUDIO_CONFIG.city}
                        </span>
                        <span className="shrink-0 font-semibold text-[#C9975E]">
                          Arraste →
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Slide 2: Autoridade editorial inspirada na composição hg7ofs.png */}
                {slideIndex === 1 && (
                  <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-[#0F2A23] p-6 sm:p-8">
                    <img
                      src={showcase.afterImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width={960}
                      height={1280}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-22 grayscale"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(15,42,35,0.72) 0%, rgba(15,42,35,0.88) 48%, rgba(15,42,35,0.98) 100%)',
                      }}
                      aria-hidden="true"
                    />
                    <div className="relative z-10">
                      <p className="text-[0.66rem] font-semibold tracking-[0.22em] text-[#C9975E] uppercase">
                        {showcase.slide2.eyebrow}
                      </p>
                      <p className="mt-2 font-display text-[1.95rem] leading-[1.06] font-semibold text-[#F5F3EE] sm:text-[2.35rem]">
                        {showcase.slide2.titleBefore}
                        <span className="text-[#C9975E]">
                          {showcase.slide2.titleAccent}
                        </span>
                        {showcase.slide2.titleAfter}
                      </p>
                      <ol className="mt-5 space-y-2.5 text-[0.98rem] font-medium text-[#F5F3EE]/92 sm:text-[1.08rem]">
                        {showcase.slide2.points.map((point, idx) => (
                          <li key={point} className="flex items-baseline gap-2.5">
                            <span className="font-bold text-[#C9975E]">{idx + 1}.</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-6 mb-3 h-px w-full bg-[#F5F3EE]/25" />
                      <p className="truncate text-[0.74rem] font-medium text-[#F5F3EE]/82">
                        {activeBusiness.displayName} • {STUDIO_CONFIG.city}
                      </p>
                    </div>
                  </div>
                )}

                {/* Slide 3: Chamada direta para agendamento */}
                {slideIndex === 2 && (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#173A30] p-7 text-center sm:p-9">
                    <div
                      className="pointer-events-none absolute inset-4 border border-[#B8864F]/40 sm:inset-5"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-5 border border-[#B8864F]/18 sm:inset-6"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex max-w-xs flex-col items-center">
                      <BarberChairEmblem className="h-9 w-9 text-[#C9975E]" />
                      <p className="mt-3.5 text-[0.66rem] font-semibold tracking-[0.24em] text-[#C9975E] uppercase">
                        {showcase.slide3.eyebrow}
                      </p>
                      <p className="mt-2 font-display text-[1.82rem] leading-[1.08] font-semibold text-[#F5F3EE] sm:text-[2.15rem]">
                        {showcase.slide3.titleBefore}
                        <span className="italic text-[#C9975E]">
                          {showcase.slide3.titleAccent}
                        </span>
                        {showcase.slide3.titleAfter}
                      </p>
                      <p className="mt-3.5 text-[0.88rem] leading-[1.58] text-[#F5F3EE]/86">
                        {showcase.slide3.body}
                      </p>
                      <div className="mt-5 w-full rounded-full border border-[#C9975E]/65 bg-[#0F2A23]/85 px-4 py-2.5 text-[0.76rem] font-bold tracking-[0.02em] text-[#C9975E]">
                        {showcase.slide3.ctaLabel}
                      </div>
                      <p className="mt-4 text-[0.72rem] font-medium text-[#F5F3EE]/76">
                        {activeBusiness.handle} • {STUDIO_CONFIG.city}
                      </p>
                    </div>
                  </div>
                )}

                {/* Contador de slide */}
                <span
                  className="pointer-events-none absolute top-3.5 right-3.5 rounded-full border border-[#F5F3EE]/20 bg-[#121212]/72 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.06em] text-[#F5F3EE] backdrop-blur-sm"
                  aria-live="polite"
                >
                  {slideIndex + 1} / {SLIDE_COUNT}
                </span>

                {/* Controles Anterior / Próximo */}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Slide anterior"
                  className="absolute top-1/2 left-2.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F3EE]/28 bg-[#121212]/72 text-[#F5F3EE] backdrop-blur-sm transition-colors hover:border-[#C9975E] hover:text-[#C9975E] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Próximo slide"
                  className="absolute top-1/2 right-2.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F3EE]/28 bg-[#121212]/72 text-[#F5F3EE] backdrop-blur-sm transition-colors hover:border-[#C9975E] hover:text-[#C9975E] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Barra de ações estilo Instagram + indicadores */}
              <div className="px-4 pt-3 pb-4 sm:px-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        setLikedByNiche((prev) => ({ ...prev, [niche]: !prev[niche] }))
                      }
                      aria-pressed={isLiked}
                      aria-label={isLiked ? 'Remover curtida' : 'Curtir prévia'}
                      className="inline-flex h-8 w-8 -ml-1.5 items-center justify-center rounded-full text-[#F5F3EE] transition-transform active:scale-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                    >
                      <Heart
                        className={`h-5 w-5 transition-colors ${
                          isLiked ? 'fill-[#C9975E] text-[#C9975E]' : 'text-[#F5F3EE]/92 hover:text-[#C9975E]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <MessageCircle
                      className="h-5 w-5 text-[#F5F3EE]/75 opacity-60"
                      aria-hidden="true"
                    />
                    <Send
                      className="h-5 w-5 text-[#F5F3EE]/75 opacity-60"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Dots indicadores com área de toque ampliada */}
                  <div className="flex items-center gap-1" role="group" aria-label="Indicadores do carrossel">
                    {[0, 1, 2].map((idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`Ir para o slide ${idx + 1}`}
                        aria-current={slideIndex === idx ? 'true' : undefined}
                        className="-m-1.5 flex items-center justify-center p-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#C9975E] rounded-full"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all ${
                            slideIndex === idx
                              ? 'w-5 bg-[#C9975E]'
                              : 'w-1.5 bg-[#F5F3EE]/35 hover:bg-[#F5F3EE]/60'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSavedByNiche((prev) => ({ ...prev, [niche]: !prev[niche] }))
                    }
                    aria-pressed={isSaved}
                    aria-label={isSaved ? 'Remover dos salvos' : 'Salvar prévia'}
                    className="inline-flex h-8 w-8 -mr-1.5 items-center justify-center rounded-full text-[#F5F3EE] transition-transform active:scale-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E]"
                  >
                    <Bookmark
                      className={`h-5 w-5 transition-colors ${
                        isSaved ? 'fill-[#C9975E] text-[#C9975E]' : 'text-[#F5F3EE]/92 hover:text-[#C9975E]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <p className="mt-1.5 text-[0.8rem] font-bold text-[#F5F3EE]">
                  {likeCount} curtidas
                </p>

                <div className="mt-1.5 text-[0.84rem] leading-[1.55] text-[#F5F3EE]/88">
                  <p className={captionExpanded ? 'whitespace-pre-line' : 'line-clamp-2'}>
                    <span className="mr-1.5 font-bold text-[#F5F3EE]">
                      {activeBusiness.handle}
                    </span>
                    {caption}
                  </p>
                  <button
                    type="button"
                    aria-expanded={captionExpanded}
                    onClick={() => setCaptionExpanded((prev) => !prev)}
                    className="mt-1.5 text-[0.78rem] font-semibold text-[#C9975E] transition-colors hover:text-[#F5F3EE] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9975E] rounded-sm"
                  >
                    {captionExpanded ? 'Recolher legenda' : 'Ler legenda completa'}
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Faixa contextual de conversão abaixo da vitrine */}
        <div className="reveal-item mx-auto mt-8 flex max-w-5xl flex-col items-start justify-between gap-4 rounded-2xl border border-[#B8864F]/35 bg-[#0F2A23] px-5 py-5 sm:flex-row sm:items-center sm:px-8 sm:py-6">
          <div className="max-w-xl">
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-[#C9975E] uppercase">
              {isCustomPreview
                ? `Mensagem pronta no WhatsApp com o seu ${activeBusiness.handle}`
                : 'Pronto para ver suas próprias fotos assim?'}
            </p>
            <p className="mt-1.5 font-display text-[1.32rem] leading-[1.2] font-semibold text-[#F5F3EE] sm:text-[1.55rem]">
              {COPY.note}
            </p>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-gold inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3.5 text-[0.84rem] font-bold sm:w-auto sm:gap-2.5 sm:px-7 sm:text-[0.92rem]"
          >
            <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 sm:h-5 sm:w-5" />
            <span>{COPY.cta}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[2.4]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
