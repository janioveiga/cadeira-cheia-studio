import { describe, expect, test } from 'bun:test';
import {
  BARBER_SHOWCASE,
  COPY,
  FAQ_ITEMS,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
} from './studio';

describe('buildWhatsAppUrl', () => {
  test('returns valid wa.me URL for configured phone number with encoded message', () => {
    const url = buildWhatsAppUrl();
    const expectedMessage =
      'Olá! Vim pela página do Cadeira Cheia Studio e quero meus 3 posts grátis.';
    expect(url).toBe(
      `https://wa.me/${STUDIO_CONFIG.whatsappPhone}?text=${encodeURIComponent(expectedMessage)}`,
    );
    expect(url.startsWith('https://wa.me/5538999999999?text=')).toBe(true);
  });
});

describe('showcase and FAQ structure', () => {
  test('uses distinct headlines on comparator and carousel Slide 1', () => {
    const comparatorHeadline = `${BARBER_SHOWCASE.comparatorCover.titleBefore}${BARBER_SHOWCASE.comparatorCover.titleAccent}${BARBER_SHOWCASE.comparatorCover.titleAfter}`;
    const carouselHeadline = `${BARBER_SHOWCASE.carouselCover.titleBefore}${BARBER_SHOWCASE.carouselCover.titleAccent}${BARBER_SHOWCASE.carouselCover.titleAfter}`;
    expect(comparatorHeadline).toBe('O corte que fala por você.');
    expect(carouselHeadline).toBe('Antes da cadeira, o perfil.');
    expect(comparatorHeadline).not.toBe(carouselHeadline);
  });

  test('keeps exactly 3 concise non-redundant FAQ items', () => {
    expect(FAQ_ITEMS.length).toBe(3);
  });
});

describe('verbatim copy and brand guardrails', () => {
  test('matches COPY.cta and every required Brazilian Portuguese string', () => {
    expect(COPY.cta).toBe('Testar grátis');
    expect(COPY.badge).toBe('Conteúdo para Barbearias & Estética — Montes Claros/MG');
    expect(`${COPY.heroTitleBefore}${COPY.heroTitleAccent}${COPY.heroTitleAfter}`).toBe(
      'Sua barbearia posta, mas a cadeira não enche?',
    );
    expect(COPY.heroTitleAccent).toBe('cadeira não enche');
    expect(COPY.heroSubtitle).toBe(
      'A gente transforma as fotos reais do seu trabalho em posts prontos, toda semana. Você registra, a gente transforma.',
    );
    expect(COPY.note).toBe('Comece com 3 posts gratuitos, sem compromisso.');
    expect(COPY.howSteps.map((step) => step.title)).toEqual([
      '1. Você envia fotos reais',
      '2. A gente produz arte e legenda',
      '3. Você recebe pronto pra postar',
    ]);
    expect(COPY.whatWeDo).toBe(
      'Posts e carrosséis, legendas, calendário de postagens, arte avulsa e edição de vídeo curto sob demanda.',
    );
    expect(COPY.whoIsItFor).toBe(
      'Barbearias e estética de Montes Claros que querem constância sem tomar tempo da equipe.',
    );
    expect(COPY.finalCta).toBe('Quem chega pelo Instagram precisa encontrar você.');
    expect(COPY.footer).toBe('Cadeira Cheia Studio • Montes Claros/MG · @cadeiracheia.studio');
  });

  test('never contains forbidden city or inspiration reference strings', () => {
    const serialized = JSON.stringify({
      STUDIO_CONFIG,
      COPY,
      BARBER_SHOWCASE,
      FAQ_ITEMS,
    });

    expect(serialized).not.toContain('Belo Horizonte');
    expect(serialized).not.toContain('Direct: IDEIAS');
    expect(serialized.toLowerCase()).not.toContain('direct: ideias');
  });
});
