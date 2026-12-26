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
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NicheShowcase {
  id: NicheId;
  label: string;
  categoryTag: string;
  defaultBusiness: NormalizedBusiness;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeCaption: string;
  afterCaption: string;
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
  cityShort: 'Montes Claros',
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
      description:
        'Bateu foto do corte, da barba ou do atendimento no celular? Só mandar direto pelo WhatsApp, sem produção complexa.',
    },
    {
      number: '02',
      title: '2. A gente produz arte e legenda',
      description:
        'Direção editorial no padrão da sua marca, recorte estratégico, título forte e legenda escrita para gerar agendamento.',
    },
    {
      number: '03',
      title: '3. Você recebe pronto pra postar',
      description:
        'Você aprova e publica no horário certo. Constância semanal sem parar a equipe e sem perder tempo pensando no que postar.',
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
  {
    number: '01',
    label: 'Posts e carrosséis',
    detail: 'Direção editorial com as fotos reais do seu dia\u00A0a\u00A0dia.',
  },
  {
    number: '02',
    label: 'Legendas',
    detail: 'Texto direto, humano e pensado para levar o cliente ao WhatsApp.',
  },
  {
    number: '03',
    label: 'Calendário de postagens',
    detail: 'Sequência organizada da semana para manter o perfil sempre ativo.',
  },
  {
    number: '04',
    label: 'Arte avulsa',
    detail: 'Avisos de agenda, feriados, promoções pontuais e datas especiais.',
  },
  {
    number: '05',
    label: 'Edição de vídeo curto sob demanda',
    detail: 'Cortes limpos, ritmo certo e legenda legível para Reels.',
  },
];

export const AUDIENCE_CHIPS = [
  'Barbearias',
  'Estética & Sobrancelhas',
  'Salões & Clínicas Locais',
] as const;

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
    categoryTag: 'Corte, barba & acabamento',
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
    beforeCaption: 'ANTES · Foto no celular',
    afterCaption: 'DEPOIS · Pronto pra postar',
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
      body: 'Acabamento preciso na navalha, horário marcado e cuidado real em Montes Claros.',
      ctaLabel: 'Chame no WhatsApp e reserve seu horário',
    },
    initialLikes: 184,
    buildCaption: (business) =>
      `Degradê limpo, transição natural e acabamento na navalha — do jeito que quem senta na ${business.displayName} merece.\n\nNão é só cortar o cabelo. É sair pronto pra semana inteira, sem fila e com o horário respeitado.\n\nA agenda da semana já está aberta em Montes Claros/MG. Garanta o seu horário pelo link da bio ou chama no WhatsApp.\n\n${business.handle} · #barbeariamontesclaros #montesclaros #fadebrasil #barbeariaeditorial`,
  },
  estetica: {
    id: 'estetica',
    label: 'Estética',
    categoryTag: 'Sobrancelhas, pele & beleza',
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
    beforeCaption: 'ANTES · Foto no celular',
    afterCaption: 'DEPOIS · Pronto pra postar',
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
      body: 'Protocolo individualizado com olhar técnico e acabamento leve em Montes Claros.',
      ctaLabel: 'Consulte horários disponíveis no WhatsApp',
    },
    initialLikes: 246,
    buildCaption: (business) =>
      `Quando o detalhe respeita o formato natural do seu rosto, o resultado não precisa exagerar para chamar atenção.\n\nNa ${business.displayName}, cada sessão começa pela avaliação cuidadosa e termina com acabamento leve e duradouro.\n\nSeparamos os últimos horários desta semana em Montes Claros/MG. Envie uma mensagem para agendar a sua avaliação.\n\n${business.handle} · #esteticamontesclaros #montesclaros #sobrancelhasmoc #belezanatural`,
  },
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'fotos-celular',
    question: 'Preciso ter câmera profissional ou contratar fotógrafo?',
    answer:
      'Não. As fotos que você já tira no celular depois de cada atendimento são exatamente o material que usamos. A gente orienta enquadramento simples quando quiser evoluir, e transforma o registro real em arte editorial pronta para o feed.',
  },
  {
    id: 'tres-posts-gratis',
    question: 'Os 3 posts gratuitos têm algum compromisso ou pegadinha?',
    answer:
      'Zero compromisso. Você envia 3 fotos reais pelo WhatsApp, nós entregamos as 3 artes com legenda pronta e você avalia o padrão visual direto no seu perfil. Só continua se fizer sentido para a sua rotina.',
  },
  {
    id: 'prazo-entrega',
    question: 'Em quanto tempo recebo meus posts prontos?',
    answer:
      'Os 3 posts de teste são entregues em até 48 horas úteis após o envio das fotos e do @ do seu perfil. No acompanhamento semanal, o calendário sai fechado para você só aprovar e postar com tranquilidade.',
  },
  {
    id: 'barbearia-e-estetica',
    question: 'Vocês atendem só barbearias ou também estética e salões?',
    answer:
      'Atendemos barbearias, estúdios de estética, sobrancelhas, cílios e salões em Montes Claros/MG. A identidade visual e o tom das legendas se adaptam totalmente ao público e ao posicionamento do seu espaço.',
  },
];
