# Cadeira Cheia Studio Landing Page — Implementation Plan

- **Spec:** `docs/superpowers/specs/2026-12-26-cadeira-cheia-landing-design.md`
- **Stack:** React 19 + Vite 6 + TypeScript + Tailwind CSS v4 + Lucide React + Node static `server.js` (no Dockerfile / project.toml)
- **Test Runner:** `bun test`

## Phases

1. **Bootstrap & Subagents** — Initialize git repo in `/home/antigravity/cadeira-cheia-studio`, define `art-director-assets`, `editorial-frontend-architect`, and `marketing-creative-reviewer` custom subagents (plus built-in `browser` Flash QA subagent).
2. **Art Direction & Imagery (`art-director-assets`)** — Attempt `gemini-nano-banana-3` (with `AQ.` key read transiently from env var only, never written to disk) and fallback seamlessly to built-in `generate_image` guided by the 10 uploaded references. Produce 6 clean WebP images in `public/images/` and visually inspect every image.
3. **Frontend Engineering (`editorial-frontend-architect`)** — Scaffold Vite/React/TS/Tailwind v4, Node `server.js`, `src/config/studio.ts` + unit tests (`src/config/studio.test.ts`), modern-web-guidance compliant scroll reveal / slider / accordion, editorial components, and build verification (`bun test`, `bun run build`, `node --check server.js`).
4. **Live Visual & Interaction QA (`browser`, Flash)** — Serve `./dist` on `http://localhost:8080` (`IsDaemon: true`), test desktop (`1440×900`) and mobile (`390×844`) viewports, test all interactive flows (tabs, Before/After slider, carousel + caption, live `@` preview + `wa.me` href, FAQ), check zero console errors / broken images / horizontal overflow, and capture screenshots.
5. **Marketing & Creative Review (`marketing-creative-reviewer`) + Polish Wave** — Audit rendered screenshots, copy, and UX on 6 axes (1–10); apply all Must-Fix and High-Impact Polish items via `editorial-frontend-architect`; rebuild, re-verify in browser, clean temporary screenshots, verify secret hygiene (`rg "AQ\.Ab8"` empty), and commit cleanly.
6. **Delivery** — Keep `node server.js` running (`IsDaemon: true`), publish `.url.json` bookmark pointing to `http://localhost:8080`, summarize all 4 subagents' outputs, remind user to rotate the pasted key, and offer Cloud Run deployment.
