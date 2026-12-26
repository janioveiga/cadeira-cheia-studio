# Cadeira Cheia Studio — Landing Page Oficial

Landing page editorial minimalista para o **Cadeira Cheia Studio** (`@cadeiracheia.studio`, Montes Claros/MG), projetada para converter proprietários de barbearias e espaços de estética locais diretamente para o WhatsApp (`wa.me`) com a oferta de **3 posts gratuitos**.

---

## Sumário

- [Visão Geral](#visão-geral)
- [Principais Recursos](#principais-recursos)
- [Identidade Visual & Tipografia](#identidade-visual--tipografia)
- [Stack Tecnológica](#stack-tecnológica)
- [Estrutura do Repositório](#estrutura-do-repositório)
- [Como Rodar Localmente](#como-rodar-localmente)
- [Configuração Rápida (WhatsApp, Textos e Imagens)](#configuração-rápida-whatsapp-textos-e-imagens)
- [Documentação Detalhada](#documentação-detalhada)
- [Deploy em Produção](#deploy-em-produção)

---

## Visão Geral

O **Cadeira Cheia Studio** produz conteúdo semanal para Instagram — **postagens com calendário, produção de artes e edição de vídeos** — para negócios locais de Montes Claros/MG.

A página foi desenhada com arquitetura **flat-editorial minimalista** (superfícies sólidas, tipografia de revista, zero excesso de caixas ou gradientes decorativos e carregamento rápido no 4G), guiando o visitante em uma narrativa limpa e centralizada até o clique no WhatsApp.

## Principais Recursos

- **Hero Editorial Centralizado (LCP Otimizado):** fotografia de capa em alta prioridade (`fetchpriority="high"`) sob véu sólido verde-profundo, título serifado de alto contraste e CTA direto para `wa.me`.
- **Comparador Interativo Antes → Depois:** cortina deslizável acessível por toque, mouse e setas do teclado (`<input type="range">` nativo) comparando uma foto real de celular com a arte finalizada.
- **Fluxo "Como Funciona" em 3 Passos:** alinhamento de calendário, produção de artes/vídeos e entrega pronta para postar.
- **Simulador de Carrossel do Instagram (3 Slides):** prévia navegável com capa editorial, slide de calendário semanal, slide de chamada para agenda, curtida/salvamento interativos e legenda expansível.
- **Contraste Editorial Off-White:** seção de respiro visual em `#F5F3EE` apresentando *O que fazemos* e *Pra quem é*.
- **FAQ Nativo Acessível:** acordeão construído com `<details>` / `<summary>` e animação suave via `::details-content` respeitando `prefers-reduced-motion`.
- **Fontes Auto-Hospedadas (Zero Dependência Externa):** `Playfair Display` e `Manrope` empacotadas em `.woff2` via `@fontsource`, garantindo renderização idêntica sem bloqueios de rede.
- **Servidor Estático Pronto para Cloud:** `server.js` em Node.js puro (zero dependências de runtime) com cabeçalhos de segurança, cache imutável para assets com hash e fallback SPA.

## Identidade Visual & Tipografia

| Token | Cor / Fonte | Aplicação |
| :--- | :--- | :--- |
| **Verde Profundo** | `#0F2A23` | Superfície principal escura, Hero, Como Funciona e Chamada Final |
| **Preto Fosco** | `#121212` | Palco da Vitrine Antes/Depois, Prévia do Post, FAQ e Rodapé |
| **Dourado Queimado** | `#B8864F` / `#C9975E` | Botões principais, destaques em itálico, filetes e emblema |
| **Off-White Editorial** | `#F5F3EE` | Tipografia principal sobre escuro e seção de contraste *O que fazemos* |
| **Verde de Apoio** | `#173A30` | Bloco *Pra quem é*, Slide 3 e elementos internos |
| **Títulos (Display)** | `Playfair Display` | Títulos (`500`, `600`, `700`, `600 italic`) com palavra-chave em dourado |
| **Corpo & UI (Sans)** | `Manrope` | Subtítulos, botões, navegação, FAQ e legendas (`400`–`700`) |

## Stack Tecnológica

- **Frontend:** React 19 + TypeScript 5.8 + Vite 6
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS moderno nativo (`::details-content`, `animation-timeline: view()` com fallback `IntersectionObserver`)
- **Ícones & Marca:** `lucide-react` + emblema vetorial autoral `BarberChairEmblem.tsx`
- **Tipografia Local:** `@fontsource/playfair-display` e `@fontsource/manrope`
- **Servidor de Produção:** Node.js ESM (`node:http`, `server.js`)
- **Testes Unitários:** `bun test` (`src/config/studio.test.ts`)

## Estrutura do Repositório

```text
cadeira-cheia-studio/
├── docs/
│   ├── PROJECT_DOCUMENTATION.md        # Documentação completa de arquitetura, design, UX e operação
│   └── superpowers/                    # Histórico de especificação e plano inicial de engenharia
├── public/
│   └── images/                         # Fotografias WebP otimizadas (hero e pares antes/depois)
├── src/
│   ├── components/
│   │   ├── BarberChairEmblem.tsx       # Emblema vetorial SVG da cadeira clássica
│   │   ├── Navbar.tsx                  # Cabeçalho fixo minimalista e centralizado
│   │   ├── HeroSection.tsx             # Dobra principal com imagem de fundo e CTA wa.me
│   │   ├── TransformationShowcase.tsx  # Comparador interativo Antes → Depois
│   │   ├── HowItWorksSection.tsx       # Processo em 3 etapas
│   │   ├── PostPreviewSection.tsx      # Simulador de carrossel de 3 slides + legenda
│   │   ├── OfferAndAudienceSection.tsx # Seção off-white: O que fazemos + Pra quem é
│   │   ├── FaqSection.tsx              # Acordeão nativo de dúvidas rápidas
│   │   ├── FinalCtaAndFooter.tsx       # Chamada final de conversão e rodapé assinado
│   │   └── WhatsAppIcon.tsx            # Ícone vetorial do WhatsApp
│   ├── config/
│   │   ├── studio.ts                   # Ponto único de configuração (WhatsApp, textos, vitrine, FAQ)
│   │   └── studio.test.ts              # Testes automatizados de URL, estrutura e guardrails de marca
│   ├── hooks/
│   │   └── useScrollReveal.ts          # Fallback IntersectionObserver para animações de entrada
│   ├── App.tsx                         # Orquestração vertical das seções
│   ├── index.css                       # Tokens de tema, estilos de CTA, range slider e acordeão
│   └── main.tsx                        # Ponto de entrada React + importação das fontes .woff2
├── index.html                          # HTML base pt-BR, metadados SEO/OG e favicon SVG inline
├── server.js                           # Servidor HTTP estático de produção (porta PORT || 8080)
├── package.json                        # Scripts e dependências
└── vite.config.ts                      # Configuração do bundler Vite + Tailwind v4
```

## Como Rodar Localmente

Pré-requisitos: **Node.js 22+** e **Bun** (ou **npm**).

```bash
# 1. Instalar dependências
bun install

# 2. Rodar ambiente de desenvolvimento com hot reload
bun run dev

# 3. Executar testes unitários
bun test

# 4. Gerar build de produção em ./dist
bun run build

# 5. Iniciar servidor estático de produção (http://localhost:8080)
npm start
```

## Configuração Rápida (WhatsApp, Textos e Imagens)

Toda a configuração comercial e textual fica isolada em **`src/config/studio.ts`**:

1. **Trocar o número oficial do WhatsApp (DDD 38):**
   Abra `src/config/studio.ts` e altere `STUDIO_CONFIG.whatsappPhone` (apenas dígitos, com DDI `55` + DDD `38` + número):
   ```ts
   export const STUDIO_CONFIG = {
     brandName: 'Cadeira Cheia Studio',
     city: 'Montes Claros/MG',
     whatsappPhone: '5538991234567', // Substitua pelo número oficial
     instagramHandle: '@cadeiracheia.studio',
     instagramUrl: 'https://instagram.com/cadeiracheia.studio',
   } as const;
   ```
2. **Personalizar a mensagem automática do `wa.me`:**
   Edite a constante `message` dentro de `buildWhatsAppUrl()` no mesmo arquivo `src/config/studio.ts`.
3. **Substituir pelas fotos reais de clientes:**
   Troque os arquivos `.webp` em `public/images/` mantendo a proporção (`16:9` para `hero-barber.webp` e `3:4` ou `4:5` para `barber-before.webp` e `barber-after.webp`) ou aponte novos caminhos em `BARBER_SHOWCASE`.

## Documentação Detalhada

Para detalhes completos sobre arquitetura de componentes, decisões de UI/UX, acessibilidade, otimização de performance, cabeçalhos HTTP e guia de publicação, consulte:

- **[Documentação Completa do Projeto (`docs/PROJECT_DOCUMENTATION.md`)](docs/PROJECT_DOCUMENTATION.md)**

## Deploy em Produção

O projeto está pronto para deploy imediato em **Google Cloud Run**, **Render**, **Railway**, **Fly.io** ou qualquer hospedagem estática (**Vercel**, **Netlify**, **Cloudflare Pages** servindo `dist/`):

- **Comando de Build:** `npm run build` (ou `bun run build`)
- **Comando de Start (containers/Node):** `npm start` (`node server.js`, escutando automaticamente `process.env.PORT || 8080` e fazendo bind em `0.0.0.0` quando `K_SERVICE` está definido no Cloud Run).

---

**Cadeira Cheia Studio** • Montes Claros/MG · [@cadeiracheia.studio](https://instagram.com/cadeiracheia.studio)
