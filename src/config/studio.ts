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
  cta: 'Testar grátis',
  note: 'Comece com 3 posts gratuitos, sem compromisso.',
  howSteps: [
    {
      title: '1. Você envia fotos reais',
      description: 'Direto pelo WhatsApp, do jeito que tirou no celular.',
    },
    {
      title: '2. A gente produz arte e legenda',
      description: 'Arte no padrão da sua marca e legenda pra gerar agenda.',
    },
    {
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
  caption:
    'Degradê limpo e acabamento na navalha na Barbearia Dom Duarte. Agenda da semana aberta em Montes Claros/MG — garanta seu horário no WhatsApp.\n\n#barbeariamontesclaros #montesclaros',
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'fotos-celular',
    question: 'Preciso ter câmera profissional?',
    answer:
      'Não. As fotos tiradas no celular depois de cada atendimento já bastam para criarmos arte pronta para o feed.',
  },
  {
    id: 'prazo-entrega',
    question: 'Em quanto tempo recebo os 3 posts?',
    answer:
      'Os 3 posts de amostra chegam em até 48 horas úteis após você enviar as fotos pelo WhatsApp.',
  },
  {
    id: 'rotina-semanal',
    question: 'Como funciona toda semana?',
    answer:
      'Você manda as fotos do que fez na semana; nós devolvemos arte e legenda prontas para aprovar e postar.',
  },
];
