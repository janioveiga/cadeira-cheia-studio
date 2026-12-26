# Documentação Detalhada do Projeto — Cadeira Cheia Studio

Este documento descreve em profundidade o posicionamento, a arquitetura técnica, o sistema visual, os fluxos interativos, as garantias de acessibilidade/performance e o guia de manutenção da landing page do **Cadeira Cheia Studio** (`@cadeiracheia.studio`, Montes Claros/MG).

---

## 1. Contexto e Objetivo de Negócio

### 1.1 Proposta de Valor
O **Cadeira Cheia Studio** atende barbearias e espaços de estética de **Montes Claros/MG** que precisam manter presença constante e profissional no Instagram sem tomar tempo da equipe durante a rotina de atendimentos. A entrega combina:
- **Postagens com calendário semanal**
- **Produção de artes com direção editorial**
- **Legendas estratégicas voltadas para agendamento**
- **Edição de vídeos curtos**

### 1.2 Estratégia de Conversão
Em vez de formulários longos ou tabelas de preços que geram atrito frio, toda a página opera com **um único objetivo de conversão**: levar o visitante a clicar em **"Testar grátis"** para solicitar **3 posts gratuitos, sem compromisso**, abrindo diretamente uma conversa no WhatsApp (`https://wa.me/<numero>?text=...`) com mensagem pré-preenchida pronta para acionar a automação de atendimento.

---

## 2. Direção de Arte e Sistema de Design

### 2.1 Filosofia Visual (Flat-Editorial Minimalista)
A interface segue o princípio *"menos, porém melhor"*:
- **Eixo centralizado:** cabeçalhos, blocos de leitura, comparador, prévia de post, FAQ e chamadas de ação seguem alinhamento central limpo, facilitando a leitura vertical rápida no celular (principal origem de tráfego via Instagram).
- **Superfícies planas (flat surfaces):** ausência deliberada de sombras difusas, `backdrop-blur`, texturas pesadas, bordas brilhantes ou gradientes decorativos em botões e seções. O único gradiente da aplicação é o scrim escuro nos `36%` inferiores das fotografias da vitrine/carrossel, estritamente necessário para garantir contraste de leitura sobre a imagem.
- **Zero redundância:** apenas **2 pontos de CTA** em toda a página (dobra inicial e chamada final), sem botões repetidos no topo ou barras flutuantes competindo na tela.

### 2.2 Paleta de Cores

| Variável CSS (`@theme`) | Hex | Função na Interface |
| :--- | :--- | :--- |
| `--color-emerald-deep` | `#0F2A23` | Cor primária de fundo (Navbar, Hero, Card do Carrossel, Como Funciona, Chamada Final) |
| `--color-matte-black` | `#121212` | Contraste de palco escuro (Vitrine Antes/Depois, Seção Como o Post Fica, FAQ e Rodapé) |
| `--color-gold-burnished` | `#B8864F` | Preenchimento sólido dos botões `.cta-gold`, linha divisória do comparador e filetes |
| `--color-gold-bright` | `#C9975E` | Estado `:hover` dos botões e palavras-chave em itálico sobre fundos escuros (contraste WCAG AA `5.86:1` sobre `#0F2A23`) |
| `--color-gold-bronze` | `#8C6130` | Eyebrows sobre fundo claro `#F5F3EE` (contraste WCAG AA `4.9:1`) |
| `--color-offwhite` | `#F5F3EE` | Cor principal de texto sobre fundos escuros e fundo da seção *O que fazemos* |
| `--color-emerald-support` | `#173A30` | Superfície de destaque do card *Pra quem é*, Slide 3 do carrossel e avatares |

### 2.3 Sistema Tipográfico Padronizado
As fontes são servidas localmente em `.woff2` via `@fontsource` (importadas em `src/main.tsx`), eliminando requisições externas ao Google Fonts, bloqueios de ORB/adblockers e *layout shift*:

- **Display (`Playfair Display` — `500`, `600`, `700`, `600 italic`):** exclusiva para títulos (`h1`, `h2`, `h3`), manchetes das artes demonstrativas e marca no cabeçalho.
- **Sans (`Manrope` — `400`, `500`, `600`, `700`):** aplicada em subtítulos, parágrafos, botões, selos superiores (*eyebrows*), FAQ, contadores e legendas.

**Escala padronizada:**
- `H1` (Hero): `2.35rem` (mobile) → `3.5rem` (tablet) → `4.15rem` (desktop), `leading-[1.08]`, `text-balance`.
- `H2` (Títulos de seção): `2rem` (mobile) → `2.5rem` (desktop), `leading-[1.12]`.
- `Eyebrows` (Selos de seção): `0.75rem` (`text-xs`), `font-semibold`, `uppercase`, `tracking-[0.14em]`.
- Corpo principal e FAQ: `0.96rem`–`1.1rem` com opacidade `/85`–`/90` sobre escuro para leitura confortável mesmo sob brilho externo no celular.

---

## 3. Arquitetura da Aplicação e Fluxo das Seções

A página é composta por **7 blocos semânticos** orquestrados em `src/App.tsx`:

```mermaid
flowchart TD
    Nav["Navbar fixa (#0F2A23)<br/>Marca + Âncoras centralizadas"] --> Hero["1. HeroSection (#topo)<br/>Foto de capa + Proposta + CTA Testar grátis"]
    Hero --> Vitrine["2. TransformationShowcase (#vitrine)<br/>Comparador interativo Antes → Depois"]
    Vitrine --> Como["3. HowItWorksSection (#como-funciona)<br/>3 passos: Calendário → Artes e Vídeos → Pronto pra postar"]
    Como --> Post["4. PostPreviewSection (#post-pronto)<br/>Simulador de Carrossel 3 Slides + Legenda"]
    Post --> Servicos["5. OfferAndAudienceSection (#servicos)<br/> Contraste Off-White (#F5F3EE): O que fazemos + Pra quem é"]
    Servicos --> Faq["6. FaqSection (#duvidas)<br/>Acordeão nativo com 3 dúvidas diretas"]
    Faq --> Final["7. FinalCtaAndFooter<br/>Chamada final + CTA wa.me + Rodapé @cadeiracheia.studio"]
```

### Detalhamento dos Componentes (`src/components/`)

1. **`Navbar.tsx`**
   - Cabeçalho fixo (`fixed top-0 z-50`) em `#0F2A23` sólido.
   - Adiciona borda inferior discreta (`border-[#F5F3EE]/10`) ao rolar mais de `32px`.
   - No desktop (`md:grid-cols-[1fr_auto_1fr]`), mantém a marca à esquerda e os 3 links (`Vitrine`, `Como funciona`, `Serviços`) matematicamente centralizados; no mobile, centraliza a marca sem poluição visual.

2. **`HeroSection.tsx` (`#topo`)**
   - Renderiza `/images/hero-barber.webp` (`1600×900`) como plano de fundo em tela cheia com `fetchPriority="high"` (candidato principal de LCP, sem `loading="lazy"`).
   - Aplica véu uniforme `bg-[#0F2A23]/76` para preservar a atmosfera da cadeira clássica iluminada ao fundo sem comprometer o contraste da tipografia centralizada.
   - Contém o selo regional, `H1` com destaque em itálico dourado (`cadeira não enche`), subtítulo da proposta, botão primário `.cta-gold` e nota de ausência de compromisso.

3. **`TransformationShowcase.tsx` (`#vitrine`)**
   - Comparador tátil `4:5` (`max-w-[390px]`) construído sobre duas camadas sincronizadas via variável CSS `--pos`:
     - **Base (`Depois`):** foto tratada (`barber-after.webp`) + scrim inferior + tipografia HTML/CSS nítida (*"O corte que fala por você."*).
     - **Recorte superior (`Antes`):** foto crua de celular (`barber-before.webp`) recortada dinamicamente com `clip-path: inset(0 calc(100% - var(--pos)) 0 0)`.
   - Controlado por um `<input type="range" min={0} max={100}>` invisível cobrindo toda a área (`.comparator-range`), garantindo arraste fluido no touch/mouse, navegação por teclado (`←` / `→`) e `aria-valuetext` descritivo para leitores de tela.

4. **`HowItWorksSection.tsx` (`#como-funciona`)**
   - Grade aberta de 3 colunas (`md:grid-cols-3`) sobre `#0F2A23` com filetes horizontais dourados (`w-10 bg-[#B8864F]`), explicando a rotina semanal sem jargões técnicos.

5. **`PostPreviewSection.tsx` (`#post-pronto`)**
   - Posicionada estrategicamente logo após o passo *"3. Você recebe pronto pra postar"*, materializando a entrega final.
   - Simula um post real de carrossel `4:5` no Instagram com 3 slides distintos:
     - **Slide 1 (Capa):** fotografia editorial + manchete *"Antes da cadeira, o perfil."* (distinta da manchete do comparador para evitar repetição).
     - **Slide 2 (Conteúdo):** card tipográfico em `#0F2A23` destacando o trio semanal (artes, vídeos curtos editados e horários livres).
     - **Slide 3 (Conversão):** card em `#173A30` com emblema da marca e chamada direta para agendamento.
   - Os botões `<` e `>` ficam na barra inferior ao lado dos indicadores de página (`• • •`), nunca sobrepondo a arte ou o texto dos slides. Inclui curtida interativa (`aria-pressed`), salvamento e expansão da legenda completa (`aria-expanded`).

6. **`OfferAndAudienceSection.tsx` (`#servicos`)**
   - Quebra de ritmo visual em fundo claro `#F5F3EE` com texto `#0F2A23`.
   - Apresenta de forma direta *O que fazemos* seguido do bloco sólido `#173A30` para *Pra quem é*, focado em barbearias e estética de Montes Claros/MG.

7. **`FaqSection.tsx` (`#duvidas`)**
   - Acordeão construído com elementos HTML nativos `<details>` e `<summary>` (sem tags `<h3>` dentro de `<summary>`, preservando semântica correta em leitores de tela como TalkBack/JAWS).
   - Utiliza `::details-content` com `interpolate-size: allow-keywords` e `transition-behavior: allow-discrete` para abertura animada nativa em navegadores modernos, degradando graciosamente sem JavaScript extra.

8. **`FinalCtaAndFooter.tsx`**
   - Fechamento centrado em `#0F2A23` com o emblema `BarberChairEmblem`, chamada *"Quem chega pelo Instagram precisa encontrar você."*, segundo e último botão `"Testar grátis"` e rodapé em `#121212` com link direto para `@cadeiracheia.studio`.

---

## 4. Padrões Modernos de Web, Acessibilidade e Performance

- **Otimização de LCP e Imagens:**
  - `hero-barber.webp` usa `fetchPriority="high"` e dimensões explícitas (`width={1600} height={900}`).
  - Imagens abaixo da dobra usam `loading="lazy"` e dimensões intrínsecas (`960×1280`), evitando *Cumulative Layout Shift (CLS)*.
  - Todos os assets fotográficos estão codificados em **WebP** de alta eficiência.
- **Animações Guiadas por Scroll com Fallback Seguro:**
  - Em navegadores com suporte a CSS Scroll-Driven Animations, `.reveal-item` anima apenas `opacity` e `transform` via `animation-timeline: view()` dentro de `@supports ((animation-timeline: view()) and (animation-range: entry))` e `@media (prefers-reduced-motion: no-preference)`.
  - O hook `src/hooks/useScrollReveal.ts` ativa um `IntersectionObserver` leve apenas quando o navegador não suporta `animation-timeline: view()`, garantindo que nenhum elemento fique invisível (`opacity: 0`) caso o suporte não exista ou o usuário prefira movimento reduzido.
- **Estilização Cross-Browser do Range Slider:**
  - Seletores `::-webkit-slider-*` e `::-moz-range-*` são declarados em blocos CSS separados em `src/index.css` para evitar invalidação de regra pelos motores de renderização, mantendo anel `:focus-visible` nítido.
- **Peso Final do Bundle de Produção:**
  - HTML: `~1.9 kB` (`0.89 kB` gzip)
  - CSS: `~25.8 kB` (`6.15 kB` gzip)
  - JS (React 19 + UI completa): `~254 kB` (`77.3 kB` gzip)

---

## 5. Servidor de Produção (`server.js`)

O arquivo `server.js` implementa um servidor HTTP estático usando apenas módulos nativos do Node.js (`node:http`, `node:fs/promises`, `node:path`):

- **Proteção contra Path Traversal:** normaliza o caminho da URL e valida que o arquivo resolvido permanece estritamente dentro de `./dist` (retornando `403` caso contrário).
- **Política de Cache Inteligente:**
  - `/assets/*` (JS, CSS e fontes `.woff2` com hash do Vite): `public, max-age=31536000, immutable`
  - `/images/*`: `public, max-age=604800, stale-while-revalidate=86400`
  - `index.html`: `no-cache` (garante que novas versões publicadas entrem no ar imediatamente)
- **Cabeçalhos de Segurança:** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `X-Frame-Options: SAMEORIGIN`.
- **Compatibilidade Local & Cloud Run:** escuta `process.env.PORT || 8080`, faz bind em `0.0.0.0` automaticamente quando `process.env.K_SERVICE` está presente (ambiente Cloud Run) ou `127.0.0.1` localmente, e trata `SIGTERM` / `SIGINT` com encerramento gracioso.

---

## 6. Testes Automatizados (`src/config/studio.test.ts`)

A suíte executada via `bun test` valida contratos essenciais para evitar regressões em edições futuras:
1. **Geração do link `wa.me`:** confirma formato `https://wa.me/<whatsappPhone>?text=...` e codificação UTF-8 correta da mensagem automática.
2. **Não-redundância da vitrine:** garante que a manchete do comparador Antes/Depois e a capa do carrossel (Slide 1) permanecem distintas.
3. **Enxugamento do FAQ:** verifica que o FAQ mantém exatamente 3 perguntas diretas.
4. **Posicionamento e Guardrails de Marca:** valida a presença dos pilares da oferta (`calendário`, `artes`, `vídeos`), dos textos principais da marca e garante ausência de referências indevidas a outras praças.

---

## 7. Guia Prático de Manutenção

### 7.1 Atualizar WhatsApp e Instagram
Edite `STUDIO_CONFIG` em `src/config/studio.ts`:
- `whatsappPhone`: número completo apenas com dígitos (`55` + DDD + telefone).
- `instagramHandle` e `instagramUrl`: arroba e link oficial no rodapé.

### 7.2 Alterar Textos, Passos ou Perguntas do FAQ
Todos os textos visíveis de negócio estão centralizados em `COPY`, `BARBER_SHOWCASE` e `FAQ_ITEMS` dentro de `src/config/studio.ts`. Após editar:
1. Rode `bun test` (atualize `src/config/studio.test.ts` se alterar intencionalmente textos validados pelos testes).
2. Rode `bun run build` para validar a tipagem TypeScript (`tsc -b`) e gerar o bundle atualizado.

### 7.3 Trocar o Case Demonstrativo por um Cliente Real
1. Exporte as fotos reais *Antes* e *Depois* em `.webp` na proporção `3:4` ou `4:5` (ex.: `960×1280` ou `1080×1350`) e salve em `public/images/`.
2. Atualize `businessName`, `handle`, `monogram`, `beforeImage`, `afterImage` e `caption` dentro de `BARBER_SHOWCASE` em `src/config/studio.ts`.
