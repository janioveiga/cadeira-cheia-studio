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

describe('copy positioning and brand guardrails', () => {
  test('reflects Instagram content production (calendar, arts, video editing)', () => {
    expect(COPY.cta).toBe('Testar grátis');
    expect(COPY.badge).toBe('Conteúdo para Barbearias & Estética — Montes Claros/MG');
    expect(`${COPY.heroTitleBefore}${COPY.heroTitleAccent}${COPY.heroTitleAfter}`).toBe(
      'Sua barbearia posta, mas a cadeira não enche?',
    );
    expect(COPY.heroSubtitle).toContain('calendário');
    expect(COPY.heroSubtitle).toContain('artes');
    expect(COPY.heroSubtitle).toContain('vídeos');
    expect(COPY.whatWeDo).toContain('calendário');
    expect(COPY.whatWeDo).toContain('artes');
    expect(COPY.whatWeDo).toContain('vídeos');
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
    expect(serialized.toLowerCase()).not.toContain('direct: ideias');
  });
});
