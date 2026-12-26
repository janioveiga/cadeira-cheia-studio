/**
 * Configuração central do Cadeira Cheia Studio.
 *
 * COMO TROCAR O WHATSAPP OFICIAL (DDD 38 - Montes Claros/MG):
 * Substitua apenas o valor de `whatsappPhone` abaixo pelo número real
 * no formato internacional com DDI + DDD + número, apenas dígitos.
 * Exemplo: "5538991234567" (sem espaços, parênteses, "+" ou hífen).
 */

export type NicheId = 'barbearia' | 'estetica';

export interface NormalizedBusiness {
  displayName: string;
  handle: string;
}

export interface HowStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  label: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NicheShowcase {
  id: NicheId;
  label: string;
  defaultBusiness: NormalizedBusiness;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  cover: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
  };
  slide2: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    points: readonly [string, string, string];
  };
  slide3: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    body: string;
    ctaLabel: string;
  };
  initialLikes: number;
  buildCaption: (business: NormalizedBusiness) => string;
}

export const STUDIO_CONFIG = {
  brandName: 'Cadeira Cheia Studio',
  city: 'Montes Claros/MG',
  whatsappPhone: '5538999999999', // <-- Troque pelo WhatsApp oficial DDD 38
  instagramHandle: '@cadeiracheia.studio',
  instagramUrl: 'https://instagram.com/cadeiracheia.studio',
  handleMaxLength: 32,
} as const;

/**
 * Copy obrigatória preservada literalmente conforme especificação do projeto.
 */
export const COPY = {
  badge: 'Conteúdo para Barbearias & Estética — Montes Claros/MG',
  heroTitleBefore: 'Sua barbearia posta, mas a ',
  heroTitleAccent: 'cadeira não enche',
  heroTitleAfter: '?',
  heroSubtitle:
    'A gente transforma as fotos reais do seu trabalho em posts prontos, toda semana. Você registra, a gente transforma.',
  cta: 'Quero meus 3 posts grátis',
  note: 'Comece com 3 posts gratuitos, sem compromisso.',
  howSteps: [
    {
      number: '01',
      title: '1. Você envia fotos reais',
      description: 'Direto pelo WhatsApp, do jeito que tirou no celular.',
    },
    {
      number: '02',
      title: '2. A gente produz arte e legenda',
      description: 'Arte no padrão da sua marca e legenda pra gerar agenda.',
    },
    {
      number: '03',
      title: '3. Você recebe pronto pra postar',
      description: 'Só aprovar e postar toda semana, sem perder tempo.',
    },
  ] as const satisfies readonly HowStep[],
  whatWeDo:
    'Posts e carrosséis, legendas, calendário de postagens, arte avulsa e edição de vídeo curto sob demanda.',
  whoIsItFor:
    'Barbearias e estética de Montes Claros que querem constância sem tomar tempo da equipe.',
  finalCta: 'Quem chega pelo Instagram precisa encontrar você.',
  footer: 'Cadeira Cheia Studio • Montes Claros/MG · @cadeiracheia.studio',
} as const;

export const SERVICES_INDEX: readonly ServiceItem[] = [
  { number: '01', label: 'Posts e carrosséis' },
  { number: '02', label: 'Legendas' },
  { number: '03', label: 'Calendário de postagens' },
  { number: '04', label: 'Arte avulsa' },
  { number: '05', label: 'Edição de vídeo curto sob demanda' },
];

const CONTROL_AND_UNSAFE_CHARS_REGEX = /[\u0000-\u001F\u007F"'`<>\\]/g;
const MULTIPLE_SPACES_REGEX = /\s+/g;

function sanitizeRawText(input: string): string {
  return input
    .replace(CONTROL_AND_UNSAFE_CHARS_REGEX, ' ')
    .replace(MULTIPLE_SPACES_REGEX, ' ')
    .trim();
}

function buildHandleSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/\s+/g, '.')
    .replace(/[^a-z0-9._-]/g, '')
    .replace(/[._-]{2,}/g, '.')
    .replace(/^[._-]+|[._-]+$/g, '');
}

/**
 * Normaliza o nome ou @ digitado pelo visitante para exibir com segurança
 * nos mockups da vitrine e no link pré-preenchido do WhatsApp.
 */
export function normalizeBusinessHandle(input: string): NormalizedBusiness | null {
  const cleaned = sanitizeRawText(input);
  if (!cleaned) {
    return null;
  }

  const maxLen = STUDIO_CONFIG.handleMaxLength;
  const withoutLeadingAt = cleaned.replace(/^@+/, '').trim();
  const slug = buildHandleSlug(withoutLeadingAt);

  if (!slug || !/[a-z0-9]/.test(slug)) {
    return null;
  }

  const truncatedDisplay = withoutLeadingAt.slice(0, maxLen).trim();
  const displayName = truncatedDisplay || slug.slice(0, maxLen);

  const maxSlugLen = maxLen - 1;
  const truncatedSlug = slug.slice(0, maxSlugLen).replace(/[._-]+$/, '');
  if (!truncatedSlug) {
    return null;
  }

  return {
    displayName,
    handle: `@${truncatedSlug}`,
  };
}

export interface WhatsAppUrlOptions {
  businessInput?: string;
  niche?: NicheId;
  source?: string;
}

/**
 * Monta o link oficial wa.me com mensagem codificada em URL.
 */
export function buildWhatsAppUrl(options?: WhatsAppUrlOptions): string {
  const business = options?.businessInput
    ? normalizeBusinessHandle(options.businessInput)
    : null;

  const message = business
    ? `Olá! Sou da ${business.displayName} (${business.handle}) e quero meus 3 posts grátis do ${STUDIO_CONFIG.brandName}.`
    : `Olá! Vim pela página do ${STUDIO_CONFIG.brandName} e quero meus 3 posts grátis.`;

  return `https://wa.me/${STUDIO_CONFIG.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

export const NICHE_SHOWCASES: Record<NicheId, NicheShowcase> = {
  barbearia: {
    id: 'barbearia',
    label: 'Barbearia',
    defaultBusiness: {
      displayName: 'Barbearia Dom Duarte',
      handle: '@domduarte.moc',
    },
    beforeImage: '/images/barber-before.webp',
    afterImage: '/images/barber-after.webp',
    beforeAlt:
      'Foto simples tirada no celular de um corte masculino degradê sob luz comum da barbearia',
    afterAlt:
      'Retrato editorial de corte masculino degradê finalizado com iluminação quente e contraste sofisticado',
    cover: {
      eyebrow: 'Padrão da cadeira',
      titleBefore: 'O corte que fala ',
      titleAccent: 'por você',
      titleAfter: '.',
    },
    slide2: {
      eyebrow: 'Roteiro editorial',
      titleBefore: 'O ',
      titleAccent: 'trio',
      titleAfter: ' que funciona',
      points: [
        'Antes e depois do corte',
        'Bastidor do atendimento',
        'Horários livres da semana',
      ],
    },
    slide3: {
      eyebrow: 'Agenda da semana',
      titleBefore: 'Sua cadeira ',
      titleAccent: 'garantida',
      titleAfter: '.',
      body: 'Acabamento na navalha e hora marcada em Montes Claros.',
      ctaLabel: 'Agendar pelo WhatsApp',
    },
    initialLikes: 184,
    buildCaption: (business) =>
      `Degradê limpo e acabamento na navalha na ${business.displayName}. Agenda da semana aberta em Montes Claros/MG — garanta seu horário no WhatsApp.\n\n#barbeariamontesclaros #montesclaros`,
  },
  estetica: {
    id: 'estetica',
    label: 'Estética',
    defaultBusiness: {
      displayName: 'Atelier Lumière Estética',
      handle: '@lumiere.moc',
    },
    beforeImage: '/images/estetica-before.webp',
    afterImage: '/images/estetica-after.webp',
    beforeAlt:
      'Foto simples tirada no celular de um procedimento de estética facial sob luz branca comum',
    afterAlt:
      'Retrato editorial de estética e design de sobrancelhas com iluminação dourada suave em fundo verde profundo',
    cover: {
      eyebrow: 'Cuidado & naturalidade',
      titleBefore: 'Beleza natural em ',
      titleAccent: 'evidência',
      titleAfter: '.',
    },
    slide2: {
      eyebrow: 'Roteiro editorial',
      titleBefore: 'O ',
      titleAccent: 'ritmo',
      titleAfter: ' que agenda',
      points: [
        'Resultado real sob boa luz',
        'Cuidado antes e pós-sessão',
        'Vagas abertas na semana',
      ],
    },
    slide3: {
      eyebrow: 'Agenda aberta',
      titleBefore: 'Seu horário ',
      titleAccent: 'reservado',
      titleAfter: '.',
      body: 'Protocolo individual com acabamento natural em Montes Claros.',
      ctaLabel: 'Consultar horários no WhatsApp',
    },
    initialLikes: 246,
    buildCaption: (business) =>
      `Acabamento leve que valoriza o formato natural do seu rosto na ${business.displayName}. Últimos horários da semana em Montes Claros/MG — agende pelo WhatsApp.\n\n#esteticamontesclaros #montesclaros`,
  },
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'fotos-celular',
    question: 'Preciso ter câmera profissional ou contratar fotógrafo?',
    answer:
      'Não. As fotos tiradas no celular depois de cada atendimento já bastam para criarmos arte pronta para o feed.',
  },
  {
    id: 'tres-posts-gratis',
    question: 'Os 3 posts gratuitos têm algum compromisso ou pegadinha?',
    answer:
      'Zero compromisso. Você envia 3 fotos pelo WhatsApp, avalia as artes com legenda no seu perfil e só continua se fizer sentido.',
  },
  {
    id: 'prazo-entrega',
    question: 'Em quanto tempo recebo meus posts prontos?',
    answer:
      'Os 3 posts de amostra chegam em até 48 horas úteis após o envio das fotos e do seu @.',
  },
  {
    id: 'barbearia-e-estetica',
    question: 'Vocês atendem só barbearias ou também estética e salões?',
    answer:
      'Atendemos barbearias, estética, sobrancelhas e salões em Montes Claros/MG, com identidade adaptada ao seu negócio.',
  },
];
