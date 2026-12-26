/**
 * Configuração central do Cadeira Cheia Studio.
 *
 * COMO TROCAR O WHATSAPP OFICIAL (DDD 38 - Montes Claros/MG):
 * Substitua apenas o valor de `whatsappPhone` abaixo pelo número real
 * no formato internacional com DDI + DDD + número, apenas dígitos.
 * Exemplo: "5538991234567" (sem espaços, parênteses, "+" ou hífen).
 */

export interface HowStep {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_CONFIG = {
  brandName: 'Cadeira Cheia Studio',
  city: 'Montes Claros/MG',
  whatsappPhone: '5538999999999', // <-- Troque pelo WhatsApp oficial DDD 38
  instagramHandle: '@cadeiracheia.studio',
  instagramUrl: 'https://instagram.com/cadeiracheia.studio',
} as const;

export const COPY = {
  badge: 'Conteúdo para Barbearias & Estética — Montes Claros/MG',
  heroTitleBefore: 'Sua barbearia posta, mas a ',
  heroTitleAccent: 'cadeira não enche',
  heroTitleAfter: '?',
  heroSubtitle:
    'Produzimos conteúdo para o seu Instagram toda semana: postagens com calendário, produção de artes e edição de vídeos.',
  cta: 'Testar grátis',
  note: 'Comece com 3 posts gratuitos, sem compromisso.',
  howSteps: [
    {
      title: '1. Alinhamos seu calendário',
      description: 'Definimos os temas da semana e o que você quer destacar.',
    },
    {
      title: '2. Produzimos artes e vídeos',
      description: 'Postagens com identidade própria, legendas e edição de vídeo.',
    },
    {
      title: '3. Você recebe pronto pra postar',
      description: 'Só aprovar e publicar nos dias certos, sem tomar seu tempo.',
    },
  ] as const satisfies readonly HowStep[],
  whatWeDo:
    'Postagens com calendário, produção de artes e edição de vídeos para o seu Instagram.',
  whoIsItFor:
    'Barbearias e estética de Montes Claros que querem constância sem tomar tempo da equipe.',
  finalCta: 'Quem chega pelo Instagram precisa encontrar você.',
  footer: 'Cadeira Cheia Studio • Montes Claros/MG · @cadeiracheia.studio',
} as const;

/**
 * Monta o link oficial wa.me com mensagem codificada em URL.
 */
export function buildWhatsAppUrl(): string {
  const message = `Olá! Vim pela página do ${STUDIO_CONFIG.brandName} e quero meus 3 posts grátis.`;
  return `https://wa.me/${STUDIO_CONFIG.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

export const BARBER_SHOWCASE = {
  businessName: 'Barbearia Dom Duarte',
  handle: '@domduarte.moc',
  monogram: 'BD',
  beforeImage: '/images/barber-before.webp',
  afterImage: '/images/barber-after.webp',
  beforeAlt:
    'Foto simples tirada no celular de um corte masculino degradê sob luz comum da barbearia',
  afterAlt:
    'Retrato editorial de corte masculino degradê finalizado com iluminação quente e contraste sofisticado',
  comparatorCover: {
    eyebrow: 'Padrão da cadeira',
    titleBefore: 'O corte que fala ',
    titleAccent: 'por você',
    titleAfter: '.',
  },
  carouselCover: {
    eyebrow: 'Vitrine digital',
    titleBefore: 'Antes da cadeira, ',
    titleAccent: 'o perfil',
    titleAfter: '.',
  },
  slide2: {
    eyebrow: 'Calendário semanal',
    titleBefore: 'O ',
    titleAccent: 'trio',
    titleAfter: ' que funciona',
    points: [
      'Artes de corte e acabamento',
      'Vídeos curtos editados',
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
  caption:
    'Degradê limpo e acabamento na navalha na Barbearia Dom Duarte. Agenda da semana aberta em Montes Claros/MG — garanta seu horário no WhatsApp.\n\n#barbeariamontesclaros #montesclaros',
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'materiais',
    question: 'Preciso mandar material profissional?',
    answer:
      'Não. Fotos e vídeos simples feitos no celular já bastam para montarmos as artes e edições da semana.',
  },
  {
    id: 'prazo-entrega',
    question: 'Em quanto tempo recebo a amostra grátis?',
    answer:
      'Os 3 posts de teste chegam em até 48 horas úteis pelo WhatsApp.',
  },
  {
    id: 'rotina-semanal',
    question: 'O que entra na rotina mensal?',
    answer:
      'Calendário de postagens, produção de artes, legendas e edição de vídeos curtos entregues prontos para publicar.',
  },
];
