import { describe, expect, test } from 'bun:test';
import {
  COPY,
  FAQ_ITEMS,
  NICHE_SHOWCASES,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
  normalizeBusinessHandle,
} from './studio';

describe('normalizeBusinessHandle', () => {
  test('normalizes @handle input cleanly', () => {
    expect(normalizeBusinessHandle('@barbeariarei')).toEqual({
      displayName: 'barbeariarei',
      handle: '@barbeariarei',
    });
  });

  test('strips leading whitespace and repeated @ prefixes', () => {
    expect(normalizeBusinessHandle('  @@barbeariaimperial  ')).toEqual({
      displayName: 'barbeariaimperial',
      handle: '@barbeariaimperial',
    });
  });

  test('normalizes plain business name with spaces', () => {
    expect(normalizeBusinessHandle('Barbearia Rei do Corte')).toEqual({
      displayName: 'Barbearia Rei do Corte',
      handle: '@barbearia.rei.do.corte',
    });
  });

  test('returns null for empty, whitespace, or punctuation-only inputs', () => {
    expect(normalizeBusinessHandle('')).toBeNull();
    expect(normalizeBusinessHandle('    ')).toBeNull();
    expect(normalizeBusinessHandle('@@@')).toBeNull();
    expect(normalizeBusinessHandle('!!! --- ...')).toBeNull();
  });

  test('preserves accented characters in displayName and strips diacritics from handle', () => {
    expect(normalizeBusinessHandle('Atelier Lumière Estética')).toEqual({
      displayName: 'Atelier Lumière Estética',
      handle: '@atelier.lumiere.estetica',
    });
  });

  test('strips control characters, quotes, and HTML angle brackets', () => {
    const result = normalizeBusinessHandle('  <b>"Dom\nDuarte"</b> \'Moc\'  ');
    expect(result).not.toBeNull();
    expect(result?.displayName).not.toMatch(/[<>'"`\n\r]/);
    expect(result?.handle).toMatch(/^@[a-z0-9._-]+$/);
  });

  test('truncates overlong input cleanly to 32 characters', () => {
    const longName = 'Barbearia Premium Extraordinária de Montes Claros Norte';
    const result = normalizeBusinessHandle(longName);
    expect(result).not.toBeNull();
    expect(result!.displayName.length).toBeLessThanOrEqual(32);
    expect(result!.handle.length).toBeLessThanOrEqual(32);
    expect(result!.handle.startsWith('@')).toBe(true);
    expect(result!.handle.endsWith('.')).toBe(false);
  });
});

describe('buildWhatsAppUrl', () => {
  test('builds default wa.me URL when no business input is provided', () => {
    const url = buildWhatsAppUrl();
    const expectedMessage =
      'Olá! Vim pela página do Cadeira Cheia Studio e quero meus 3 posts grátis.';
    expect(url).toBe(
      `https://wa.me/${STUDIO_CONFIG.whatsappPhone}?text=${encodeURIComponent(expectedMessage)}`,
    );
  });

  test('builds personalized URL for @barbeariarei', () => {
    const url = buildWhatsAppUrl({ businessInput: '@barbeariarei', niche: 'barbearia' });
    const expectedMessage =
      'Olá! Sou da barbeariarei (@barbeariarei) e quero meus 3 posts grátis do Cadeira Cheia Studio.';
    expect(url).toBe(
      `https://wa.me/${STUDIO_CONFIG.whatsappPhone}?text=${encodeURIComponent(expectedMessage)}`,
    );
  });

  test('builds personalized URL for plain business name', () => {
    const url = buildWhatsAppUrl({
      businessInput: 'Barbearia Rei do Corte',
      niche: 'barbearia',
      source: 'showcase',
    });
    const expectedMessage =
      'Olá! Sou da Barbearia Rei do Corte (@barbearia.rei.do.corte) e quero meus 3 posts grátis do Cadeira Cheia Studio.';
    expect(url).toBe(
      `https://wa.me/${STUDIO_CONFIG.whatsappPhone}?text=${encodeURIComponent(expectedMessage)}`,
    );
  });

  test('falls back to default message for empty or punctuation-only input', () => {
    const defaultUrl = buildWhatsAppUrl();
    expect(buildWhatsAppUrl({ businessInput: '   ' })).toBe(defaultUrl);
    expect(buildWhatsAppUrl({ businessInput: '@@@...' })).toBe(defaultUrl);
  });

  test('safely encodes accents and special characters', () => {
    const url = buildWhatsAppUrl({ businessInput: 'São José & Corte' });
    expect(url.startsWith(`https://wa.me/${STUDIO_CONFIG.whatsappPhone}?text=`)).toBe(true);
    const decoded = decodeURIComponent(url.split('?text=')[1] ?? '');
    expect(decoded).toContain('São José & Corte');
    expect(decoded).toContain('@sao.jose.corte');
  });
});

describe('verbatim copy and brand guardrails', () => {
  test('matches every required Brazilian Portuguese string character-for-character', () => {
    expect(COPY.badge).toBe('Conteúdo para Barbearias & Estética — Montes Claros/MG');
    expect(`${COPY.heroTitleBefore}${COPY.heroTitleAccent}${COPY.heroTitleAfter}`).toBe(
      'Sua barbearia posta, mas a cadeira não enche?',
    );
    expect(COPY.heroTitleAccent).toBe('cadeira não enche');
    expect(COPY.heroSubtitle).toBe(
      'A gente transforma as fotos reais do seu trabalho em posts prontos, toda semana. Você registra, a gente transforma.',
    );
    expect(COPY.cta).toBe('Quero meus 3 posts grátis');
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
      FAQ_ITEMS,
      barbeariaCaption: NICHE_SHOWCASES.barbearia.buildCaption(
        NICHE_SHOWCASES.barbearia.defaultBusiness,
      ),
      esteticaCaption: NICHE_SHOWCASES.estetica.buildCaption(
        NICHE_SHOWCASES.estetica.defaultBusiness,
      ),
      barbeariaMeta: NICHE_SHOWCASES.barbearia,
      esteticaMeta: NICHE_SHOWCASES.estetica,
    });

    expect(serialized).not.toContain('Belo Horizonte');
    expect(serialized).not.toContain('Direct: IDEIAS');
    expect(serialized.toLowerCase()).not.toContain('direct: ideias');
  });
});
