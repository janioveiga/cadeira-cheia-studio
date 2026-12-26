# Cadeira Cheia Studio — Landing Page Design Spec

- **Date:** 2026-12-26
- **Project:** Cadeira Cheia Studio (`@cadeiracheia.studio`)
- **Location:** Montes Claros/MG (exclusively; no other cities)
- **Conversion Goal:** Direct click-through to `wa.me` with pre-filled automatic message for the **"3 posts gratuitos"** offer.
- **Approach Selected:** Abordagem 3 — Editorial Interactive Showcase with Live Client `@` Preview (React + Vite + TypeScript + Tailwind CSS v4 + Node static server).

## 1. Visual Identity & Tokens

- Verde profundo: `#0F2A23` (primary dark background)
- Preto fosco: `#121212` (cinema stage & footer)
- Dourado queimado: `#B8864F` (keyword highlights, hairlines, CTA, interactive controls)
- Off-white: `#F5F3EE` (high-contrast editorial light section & primary headlines on dark)
- Verde de apoio: `#173A30` (elevated cards & interactive panels)
- Display Typography: `Playfair Display` (600/700, keyword highlighted in `#B8864F`)
- Body/UI Typography: `Manrope` (400/500/600/700)
- Brand Mark: Minimalist golden barber chair SVG emblem inspired by the uploaded reference art (`photo-20261225-230224-995xnh.jpg`).

## 2. Verbatim Required Copy

- **Selo:** `Conteúdo para Barbearias & Estética — Montes Claros/MG`
- **Título:** `Sua barbearia posta, mas a cadeira não enche?` (`cadeira não enche` in `#B8864F`)
- **Subtítulo:** `A gente transforma as fotos reais do seu trabalho em posts prontos, toda semana. Você registra, a gente transforma.`
- **Botão:** `Quero meus 3 posts grátis`
- **Nota:** `Comece com 3 posts gratuitos, sem compromisso.`
- **Como funciona:** `1. Você envia fotos reais` · `2. A gente produz arte e legenda` · `3. Você recebe pronto pra postar`
- **O que fazemos:** `Posts e carrosséis, legendas, calendário de postagens, arte avulsa e edição de vídeo curto sob demanda.`
- **Pra quem é:** `Barbearias e estética de Montes Claros que querem constância sem tomar tempo da equipe.`
- **Chamada final:** `Quem chega pelo Instagram precisa encontrar você.`
- **Rodapé:** `Cadeira Cheia Studio • Montes Claros/MG · @cadeiracheia.studio`

## 3. Non-Goals & Anti-Goals

- No backend database, login, or multi-step form (all conversions route directly to `wa.me`).
- No pricing table on the landing page.
- No "Belo Horizonte" or "Direct: IDEIAS" references from inspiration artwork.
- No tech-stack callouts in user-facing UI.
- No baked-in text or watermarks inside generated photographs (all post titles/handles are crisp HTML/CSS overlays).

## 4. Photography Assets (`public/images/*.webp`)

1. `hero-barber.webp` (16:9) — Dark emerald `#0F2A23` barbershop interior, vintage black leather/chrome chair right-of-center, amber backlit mirrors, fern, dark negative space on left/bottom.
2. `barber-before.webp` (3:4) — Raw casual smartphone photo of a fresh men's skin fade in flat bright ceiling light.
3. `barber-after.webp` (3:4) — Editorial men's fade portrait sculpted by warm `#B8864F` rim light in dark `#0F2A23`/`#121212` setting.
4. `estetica-before.webp` (3:4) — Raw casual smartphone photo of eyebrow design / skincare result in bright white studio light.
5. `estetica-after.webp` (3:4) — Editorial beauty/aesthetics portrait with warm gold key/rim light against deep emerald `#0F2A23` and dark stone.
6. `craft-tools.webp` (16:9) — Moody macro still-life of barber shears, wood-handle straight razor, and matte black clipper on honed black marble.

## 5. Interactive Architecture

1. **Navbar** — Sticky editorial header with golden chair emblem, section anchors, and `3 posts grátis` pill CTA.
2. **HeroSection** — Full-bleed emerald cover with `fetchPriority="high"` hero image, verbatim eyebrow/H1/subtitle/CTA/note visible above the fold on desktop & mobile.
3. **TransformationShowcase** (`#121212`) — Niche tabs (`Barbearia` | `Estética`), optional live `@` preview input updating overlays + Instagram handle + `wa.me` link, accessible native range slider Before → After curtain comparator (`clip-path`) with quick presets (`Foto crua` · `50 / 50` · `Post pronto`), and 3-slide interactive Instagram carousel with expandable conversion caption and interactive like toggle.
4. **HowItWorksSection** (`#0F2A23` / `#173A30`) — 3 numbered editorial acts.
5. **OfferAndAudienceSection** (`#F5F3EE`) — High-contrast magazine spread pairing verbatim `O que fazemos` + 5-item index with inset dark monolith for `Pra quem é` over `craft-tools.webp`.
6. **FaqSection** (`#121212`) — Native accessible `<details>` / `<summary>` 4-item accordion (no headings inside `<summary>`, non-exclusive, animated `::details-content`).
7. **FinalCtaAndFooter** — Cinematic closing frame + signed footer with `@cadeiracheia.studio` link.
8. **MobileStickyBar** — Mobile-only glass bottom CTA bar shown via `IntersectionObserver` after Hero CTA leaves view.

## 6. Central Configuration

- `src/config/studio.ts` isolates `whatsappPhone` (placeholder `5538999999999`), `instagramHandle`, `COPY`, `NICHE_SHOWCASES`, `FAQ_ITEMS`, `normalizeBusinessHandle`, and `buildWhatsAppUrl`.
