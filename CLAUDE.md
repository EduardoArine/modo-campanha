# CLAUDE.md — Modo Campanha

Guia para qualquer sessão de IA que trabalhe neste repositório. Leia inteiro antes de propor ou alterar algo.

**Pendências atuais (o que falta publicar, aprovar e decidir): `PENDENCIAS.md`, na raiz.** Leia antes de começar e mantenha atualizado.

## O que é

**Modo Campanha** é o portfólio profissional pessoal de **Eduardo Arine**, que apresenta a carreira dele como **uma campanha de videogame** (jogos retrô, RPGs, card games, cartuchos, interfaces de consoles antigos).

- Frase central: **"XP real, sem personagem."** Tudo é real; a linguagem de jogo é só a forma.
- Princípio de design: **"Retro na linguagem. Moderno na experiência."** (~30% retro/pixel, 70% produto digital moderno.)
- Voz: **"O sistema fala a linguagem dos videogames; Eduardo fala como pessoa."**
- **Bilíngue: pt-BR (padrão) + en**, troca em runtime (D-018). **A versão pt não mistura inglês** (D-084): só nomes próprios e identidade (MODO CAMPANHA, MC-01, MC-CART, SYSTEM HORIZON, XP, ONLINE, GitHub, LinkedIn, tecnologias).

## Direção visual aprovada (FASE 1 concluída)

**Concept 03 — Approved as Hybrid** (D-011). Não reinventar a direção nem propor novos concepts sem pedido explícito.

- **03-A** (limpo): base de estrutura, grid, hierarquia, espaçamento e do **Player Status**.
- **03-B** (atmosférico): ~30% da atmosfera do Hero (CRT, console MC-01, controle, luz quente) e base dos cartuchos **MC-CART** (shells preto, creme, grafite, laranja).
- Hero = 70% 03-A + 30% 03-B; interface implementável, não ilustração.
- Laranja `#F28C28` é a marca; paleta completa em D-014 / `docs/11`. Regra 70% neutros / 20% quentes / 10% complementares-status.
- Marca: **Modo Campanha**; símbolo: **glifo de quatro quadrados na placa do MC-CART** (G3, D-085; fonte `design/source/brand/build-symbol.mjs`; favicon e header). O monograma MC em letras não será desenhado. **MC-01** é linguagem de sistema, não marca. **Sem alien.**
- Player Card com **foto real** (oficial desde D-082: `design/source/player/eduardo-arine.png`, derivados em `public/assets/player/`). Sem levels/XP inventados (o "LV 99" do mockup virou o selo "XP 10+").
- **Pixelify Sans só em uso visualmente validado** (hoje: só o nome "EDUARDO ARINE" no Player Card, papel `display-player`, D-082; saiu da Hero em D-112): o "C" maiúsculo vira "O" (até 48 px "MC-01" lê "MO-01"), D-029. Uso novo de Pixelify exige validação visual no tamanho real. **IBM Plex Sans** para todo o resto, inclusive títulos de seção (caixa alta + peso + tracking + marcador). Sem terceira família; sem SVG para headings traduzíveis.
- Referências de imagem do concept não estão no repositório; as regras derivadas estão em `docs/04` e `docs/11`.

## Quem é Eduardo

Engenheiro de Software com mais de 10 anos em tecnologia. Formado em Tecnologia em Jogos Digitais pela FATEC Americana. Atua com frontend e backend (Angular, TypeScript, C#, .NET), IA aplicada ao desenvolvimento, UX, produto e gamificação. Campanha atual: construção da **Comunidade On**. Tem projetos pessoais ligados a games (ex.: *Paco: 23 Horas para a Última Vela*).

Fatos além destes **não devem ser presumidos**: pergunte.

## Objetivo do projeto

Registro da evolução profissional, portfólio, vitrine de projetos, ferramenta de aprendizado e extensão da identidade profissional. **Não** é uma persona de influencer.

## Regras fundamentais

1. **Não avançar uma fase significativa de design ou desenvolvimento sem aprovação do Eduardo.**
2. **Não transformar o Modo Campanha em um template genérico de portfólio de desenvolvedor.**
3. **Quando houver dúvida entre estética de jogo e usabilidade, priorizar usabilidade sem remover a identidade de jogo.**
4. **Antes de implementar uma nova ideia importante, consultar `/docs` e registrar a decisão em `docs/10-decisions.md` quando necessário.**
5. **Não inventar experiências, métricas, projetos, cargos ou resultados profissionais.**
6. **Manter o projeto divertido sem sacrificar profissionalismo.**

## Proibido

- Barras/percentuais de skill (`Angular 95%`).
- Conteúdo fictício em `src/app/data/` (exemplos só se marcados explicitamente como placeholder).
- Informações confidenciais ou internas da Comunidade On.
- Estéticas a evitar: infantil, fangame, arcade genérico, cyberpunk, terminal hacker, neon, RPG medieval, SaaS genérico, interface carregada.
- Fonte pixel em textos longos.
- Fontes proprietárias.
- Instalar biblioteca de UI (Material, PrimeNG etc.), de animação, backend, CMS ou analytics **sem decisão registrada e aprovada**.
- Animações que bloqueiam conteúdo ou ignoram `prefers-reduced-motion`.
- Easter eggs que atrapalham navegação, ou implementar efeitos de easter egg sem aprovação.
- Publicar no GitHub Pages ou ativar deploy automático sem avisar Eduardo.
- Usar marcas registradas de consoles (Nintendo, Sega etc.) nos assets ou copiar formatos de cartuchos reais. Exceção aprovada (D-091): a estética do controle do SNES nas ilustrações do Diário, porque a história fala dele; nunca com logos ou nomes de marca.
- Texto hardcoded em componentes finais: todo texto vem do dicionário de UI ou de conteúdo `Localized` (pt-BR + en).
- Alien/space invader como símbolo; avatar gerado ou pixel art no lugar da foto do Eduardo; "LV 99" e pontuações de XP sem regra real.
- Implementar tokens/componentes definitivos do design system antes da aprovação da proposta correspondente em `docs/11`.

## Documentação (`docs/`)

| Arquivo                             | Conteúdo                                          |
| ----------------------------------- | ------------------------------------------------- |
| `01-product-vision.md`              | objetivo, público, o que é / não é                |
| `02-experience-concept.md`          | cada seção e momento da experiência               |
| `03-information-architecture.md`    | ordem da onepage, âncoras, componentes            |
| `04-visual-direction.md`            | 30/70, tipografia, paleta conceitual, a evitar    |
| `05-project-cartridge-system.md`    | cartuchos, console, CRT, estados, interação       |
| `06-technical-architecture.md`      | stack, estrutura, a11y, performance, GitHub Pages |
| `07-content-model.md`               | interfaces e dados                                |
| `08-easter-eggs.md`                 | Secret Area, Konami Code, regras                  |
| `09-roadmap.md`                     | fases 0–9 e decisões em aberto                    |
| `10-decisions.md`                   | decision log (D-001...)                           |
| `11-design-system.md`               | MC Design System: princípios, cores, tipografia, grid, spacing, backlog |
| `12-home-slice-01.md`               | Plano do primeiro vertical slice da Home (Header, Hero, Player Status) |
| `13-home-slice-02.md`               | Plano do Slice 02 (Skill Loadout + Project Inventory), publicação e confidencialidade |
| `14-content-inventory.md`           | Fichas de conteúdo (MC-001, MC-002) e validação do Skill Loadout (02-0), rascunho |
| `15-home-slice-03.md`               | Plano do Slice 03 (Campaign Log): modelo, conteúdo a receber, direção A + C; Diário por capítulos §18 (D-091); Diário em rolagem §19 (D-111) |
| `16-home-slice-04.md`               | Histórico do Slice 04 (Achievements), seção removida em D-097 |
| `17-home-slice-05.md`               | Plano do Slice 05 (Final Checkpoint + footer da Home), D-052/D-054 |
| `18-home-slice-06.md`               | Histórico do Slice 06 (Current Main Quest), seção removida em D-097 |
| `19-home-slice-07.md`               | Histórico do Slice 07 (Side Quests), seção removida em D-097 |
| `20-game-feel-01.md`                | FASE 5: seleção de cartucho, inserção e CRT Project Viewer na Home (D-058) |
| `21-hero-refinement.md`             | Hero: refinamento (D-063), renders (D-066, histórico) e fundo aprovado direto (D-067, §7); acabamento e contrato da nova imagem (D-079, §8); harmonização com o MC-001 da coleção (D-089, §8.4); Hero com cara de portfólio e TV de vitrine (D-112, §11)  |
| `22-system-horizon-teaser.md`       | SYSTEM HORIZON: teaser do CRT da Hero (attract mode), arquitetura e especificação dos assets (D-068) |
| `23-system-horizon-mvp.md`          | SYSTEM HORIZON: proposta do MVP interativo (visão dos dados, 5 atos, rota /system-horizon, a11y), D-069; **descartado em D-110**, histórico |
| `24-project-inventory-experience.md` | Project Inventory: auditoria, direções A / B / H (híbrido recomendado), estados de inserção, viewer, múltiplos cartuchos; protótipo dev-only `/dev/inventory-lab`; D-075; H2 na Home §17 (D-077/D-078); biblioteca MC-CART com seis cartuchos §18 (D-087; APPROVED / FROZEN, D-088); H3, capa e dossiê dentro do CRT §19 (D-093); MC-007 — 4Change §22 (D-100) |
| `25-skill-loadout-concept-c.md`     | Arsenal de Habilidades, Concept C (Loadout Interativo): integração ao Player Status, seletores, "Ver todas", a11y, responsivo (D-092, aprovado em D-102) |
| `26-progress-xp.md`                 | Progress e XP de campanha: progresso de exploração do visitante e XP do Eduardo como fatos contados (D-102, proposta) |

Mantenha os docs em sincronia com o código. Ao concluir itens do roadmap, atualize os checkboxes.

## Arquitetura (resumo)

- Angular 22.2 + TypeScript 6.0, standalone, signals, `OnPush`, control flow nativo, SCSS, Vitest. Sem servidor: a Home (`/` e `/en`) é **pré-renderizada no build** (`@angular/ssr`, `outputMode: static`, só na configuração de produção) e hidratada no navegador; o Inventário não hidrata (`ngSkipHydration`, layout decidido no navegador); D-098. Node 24 (local e CI; upgrade em D-061).
- `src/app/features/<seção>/`: uma pasta por seção da onepage (`<nome>-section.ts`, `<section id="<nome>">`).
- `src/app/pages/home/home-page.ts`: compõe as seções **construídas** na ordem de `docs/03` (D-047). O teste `home-page.spec.ts` valida a ordem e que não há placeholders.
- `src/app/models/`: interfaces (`CampaignLogChapter` [D-070–D-074; capítulos reais, linha profissional aposentada], `Project` [D-044: serial MC-NNN, publication, tags `TagId`, cartridge embutido; `overview`, `roleSteps`, `technologyGroups` e `timeline` opcionais desde D-100], `Skill`, `SkillGroup` [Skill Loadout, sem proficiência; `icon` e `description` desde D-092], `PlayerProfile`, `SocialLink`).
- `src/app/data/`: conteúdo estático tipado (skills, tags, projetos, perfil, links sociais), com textos humanos em `Localized<T>` (ver `docs/07`).
- i18n (D-020): `src/app/core/i18n/`. **A URL é a fonte da verdade** (`/` pt-BR, `/en` en); trocar idioma = navegar. Componentes usam `inject(LocaleService).ui` (dicionário tipado) e `pick()` para conteúdo `Localized`. Todo texto novo entra em `ui.pt-BR.ts` **e** `ui.en.ts`. Sem bibliotecas de i18n; sem localStorage sobrepondo a URL.
- Modos de leitura (D-106, publicados; textos dos comentários aguardando aprovação): `features/speedrun/` (a campanha em uma tela, `<dialog>` aberto pela Hero ou por `#speedrun`, só com dados já publicados) e `features/dev-commentary/` (comentários do desenvolvedor, um cartão acima de cada seção, textos em `data/commentary.data.ts`); estado em `core/modes/modes.service.ts`, só da visita. Minijogos e SYSTEM HORIZON interativo descartados (D-107, D-110); só o teaser (D-068) continua.
- Notas de atualização (D-108, publicadas; textos aguardando aprovação): `pages/patch-notes/` (`/patch-notes` e `/en/patch-notes`, pré-renderizadas), entradas em `data/patch-notes.data.ts`, uma por publicação; **a cada deploy, acrescentar a entrada no topo**. Link no rodapé.
- `src/app/shared/ui/`: primitivos do design system: `mc-icon` (16/20/24; sem `label` = decorativo), `a[mcAction]`/`button[mcAction]` (`primary` no máximo 1 por região, `secondary`, `text`; navegação = `<a>`, ação = `<button>`), `mc-chip` (warm/cool, informativo), `mc-status` (active/in-progress, sempre com texto), `mc-section-header`. Reusar antes de criar.
- `src/app/shared/signature/`: componentes autorais: `mc-player-card` (UI digital, foto real dominante, selo com dado real e barra segmentada decorativa, sem métricas inventadas; cantos de mira removidos em D-082), `mc-cart` (objeto físico, shells dark/light/orange/cool, `role="img"`, não clicável no componente; o Inventory usa clique como atalho de ponteiro do botão "Inserir cartucho", D-058), `mc-project-summary` (nome, descrição, até 2 chips), `mc-crt-frame` (base visual do CRT, presentational, sem contexto nem textos) e `mc-crt-project-viewer` (frame + região rotulada + "INSERT CARTRIDGE"; efeitos atrás do conteúdo, nunca corta; fora do Inventory desde D-077), `mc-console` (MC-01 em três camadas oficiais, ângulo frontal desde D-095, geometria do console em `console.geometry.ts`, só transform), `mc-handheld` (portátil do celular no Inventory, D-095: cartucho atrás do corpo, conteúdo na tela) e `mc-crt-front` (CRT frontal com tubo transparente e camada digital atrás do render, D-080; no Inventory, teaser recuado 2,5% e reflexo estático no standby, D-081; filtro de tubo leve por cima do conteúdo, input `filter`, D-095). Objetos físicos usam tokens `--mc-material-*` e `--mc-shadow-object`; UI digital não. Três níveis de token: primitive → semantic UI → physical material; **material tokens não criam uma segunda paleta**. `--mc-radius-glass` só no vidro do CRT.
- CSS: orçamento de estilo por componente → enxugar antes de aumentar (D-035). Abreviações utilizadas para otimização de CSS/SCSS devem permanecer locais ao componente e documentadas. Elas não devem reduzir a clareza de APIs públicas, tokens do Design System ou contratos compartilhados.
- Showcase dev-only: `npm start` → `/dev/design-system` (D-028). Nunca registrar rotas de dev em produção.
- `src/app/core/`: infraestrutura transversal (boot, konami listener). `src/app/shared/`: componentes reutilizáveis (só criar quando um elemento se repetir).
- `src/styles/`: tokens em `tokens/` (typography, grid, spacing, breakpoints), emitidos como `--mc-*`. Em componentes: `@use 'mc' as *;` → `@include type(section-title)`, `space(5)`, `@include columns`, `@include mq(lg)`. Fontes em `src/styles/fonts/` (Pixelify Sans só em `display-player`; `display-hero` sem uso desde D-112; IBM Plex Sans no resto, D-029, D-082). Escala de spacing fechada. **Cores: só tokens semânticos** via `var(--mc-<token>)` (`--mc-text`, `--mc-accent`, `--mc-focus-ring`...); primitivos `--mc-color-*` nunca em componentes. Combinação nova de cor = adicionar em `$supported-pairs` (`tokens/_contrast.scss`); o build falha se não passar. **Filtro CRT leve no site inteiro** (D-105, `src/styles/_crt-filter.scss`: scanlines, vinheta e faixa que desce, por cima de tudo; os tubos não têm mais scanlines próprias; quem abre na camada de cima repete `--mc-crt-overlay`). Sombra só em objetos físicos; glow só no Hero visual/CRT/boot; header sólido; cantos de mira sem uso atual (saíram do Player Card em D-082).
- `public/assets/`: imagens, ícones, cartuchos, pixel art (referenciar como `assets/...`).
- Convenção de nomes do Angular 20+: `hero-section.ts` → `HeroSection` (sem sufixo `.component`).
- Código em inglês; comentários e docs em português.

## Comandos

```bash
npm start                 # dev server em http://localhost:4200
npm run build             # build de produção (base-href /)
npm run build:gh-pages    # build para GitHub Pages (base-href /modo-campanha/)
npm test -- --watch=false # testes (Vitest)
npx prettier --check "src/**/*.{ts,html,scss}"
```

CI: `.github/workflows/ci.yml` roda Prettier, testes e `build:gh-pages` em cada pull request para a `main`; não publica nada.

Deploy: `.github/workflows/deploy-pages.yml`, **disparo manual** (`workflow_dispatch`); pós-build em `scripts/pages-postbuild.mjs` (404, `/en` em inglês, canonical/hreflang, sitemap, D-084). Requer Settings → Pages → Source: GitHub Actions.

## Estado atual e regras por área

Histórico por fase em `docs/09-roadmap.md`; o porquê de cada regra está em `docs/10-decisions.md` (D-NNN).

- **Publicado** desde 2026-10-20 (D-090): https://eduardoarine.github.io/modo-campanha/. Deploy só com autorização do Eduardo (workflow manual); a cada deploy, uma nota em `data/patch-notes.data.ts` e o registro em `PENDENCIAS.md`. FASES 0 a 5 e 8 concluídas. **Sem decisão do Eduardo:** FASE 6 (segredos, `docs/08`; efeitos exigem aprovação) e Progress / XP (`docs/26`). Próxima seção ou fase só com autorização.
- **Congelados (APPROVED / FROZEN):** Header, Hero (D-089), Player Status (D-083), Inventário e biblioteca MC-CART (D-088), Final Checkpoint e footer (D-052), base técnica do teaser (D-068). Não alterar salvo regressão objetiva ou pedido do Eduardo; toda mudança neles é relatada e registrada.
- **Home:** só seções construídas, na ordem Hero, Player Status, Skill Loadout, Project Inventory, Campaign Log, Final Checkpoint + footer (renderizado pela `HomePage`, fora do `<main>`); sem placeholder público (D-047). Conquistas, Missão principal atual e Missões secundárias foram removidas (D-097; `docs/16`, `docs/18` e `docs/19` são histórico). **Nav só com destinos existentes** (Sobre / Projetos / Jornada → `#campaign-log` / Contato → `#final-checkpoint`, D-084); no mobile (< 768 px) a nav é a segunda linha do header (D-057). Skip link no shell, `scroll-padding-top` com a altura real do header (`--mc-header-block`) e offset do header no `ViewportScroller` (`app.config.ts`); SEO bilíngue no `LocaleService` (D-060).
- **Player Status (D-082):** painel único (barra de sistema MC-01 | MODO CAMPANHA | ● ONLINE, sem versão; Player Card; dados; Sobre a jornada; Estado atual + frase), ícones `pixel` no `mc-icon`. ONLINE aparece uma vez, como estado do sistema.
- **Skill Loadout (D-092, `docs/25`):** Concept C, Loadout Interativo: quatro seletores com `aria-pressed`, "Ver todas", módulo encaixado abaixo do Player Status sem alterá-lo. Só skills com `status: 'approved'` (`SKILL_LOADOUT`), sem proficiência.
- **Project Inventory (`docs/24`):** a biblioteca escolhe, o MC-01 carrega, o CRT apresenta (H3, D-093). Sete cartuchos oficiais em `cartridge-library`: MC-001 SYSTEM HORIZON, MC-002 AEDES REVENGE, MC-003 SCOUTEVO, MC-004 EOS, MC-005 AXIA, MC-006 COMUNIDADE ON, MC-007 4CHANGE (D-087, D-100). Selecionado ≠ inserido; abre com o MC-001 encaixado, na capa (D-101, `INVENTORY_START`); com cartucho inserido, uma escolha faz ejetar → inserir → carregar → PRONTO. Estado de domínio único em `inventory.machine.ts`. No PRONTO, a CAPA (`crt-cover`: arte oficial + HTML, EXPLORAR PROJETO; MC-001 com teaser) e o DOSSIÊ (`crt-dossier`: seções só com conteúdo real, uma por vez) ficam dentro do vidro; voltar à capa ou à biblioteca não ejeta; `ProjectCase` só no fallback. MC-002 a MC-007 mostram a ilustração do rótulo no CRT (contain), sem teaser. No celular, o console e a TV viram o portátil (`mc-handheld`, D-095) e o dossiê abre em tela cheia (`screen-zoom`, `<dialog>`, D-096). MC-001 = SYSTEM HORIZON (o Modo Campanha é o portfólio); a carcaça do MC-001 é a arte da coleção e a interface nunca mostra duas identidades do cartucho. O glifo de quatro quadrados no cartucho é glifo de hardware, não logo. Assets por `design/source/mc-cart/build-collection.mjs`. "PROJECT ARTWORK" nunca aparece no Inventário público. O Paco ainda não tem código MC-CART.
- **Diário de Campanha (D-111, `docs/15` §19; conteúdo e artes D-091):** leitura em rolagem: linha do tempo (`diary-ruler`), um palco preso por capítulo (`diary-stage`: mapa 16:9 decorativo com cenário + rota SVG + marcos em %, mesmo sistema de coordenadas; a arte nunca traz UI) e todas as histórias inteiras (`diary-story`); estado único em `campaign-log-section` (o marco que cruza o meio da tela). Marco de projeto leva ao cartucho (`entry.project` → `InventoryRequest`); o capítulo em andamento termina num ponto em aberto (`openNode`) que convida ao contato. Conteúdo canônico (D-074) em `CAMPAIGN_LOG_CHAPTERS`, a mesma fonte em todos os ambientes: CAPÍTULO 00 — ORIGEM (c. 1991), 01 — DO CONTROLE AO CÓDIGO (FATEC Americana, 2013–2017) e 02 — DO CÓDIGO AO PRODUTO (2018–atual, em aberto). Artes do Eduardo em `design/source/diary/`, derivadas por `build-diary.mjs`; arte ausente = placeholder. Nada de status, cadeado ou progresso sem dado; nenhuma data inferida. Resumo de marco com ~120–140 caracteres (regra editorial, sem line-clamp).
- **Final Checkpoint (D-052, `docs/17`):** Save Point Editorial: PROGRESSO SALVO, frase em `PlayerProfile.closing`, GitHub / LinkedIn / currículo (D-099) / e-mail (D-102) como ações secondary.
- **Conteúdo e publicação:** projeto só renderiza com `publication: 'approved'` explícito; serial global `MC-NNN` (a origem é campo separado); tags com tone fixo por tag (`TAGS`). Grafia pública "Comunidade ON"; nada interno da Comunidade On publicado. **Repositório público:** nunca colocar no runtime ou nos docs nomes de aprovadores, fluxos internos ou dados de revisão (D-042). Não implementar conteúdo antes da aprovação dele.
- Conteúdo humano em `src/app/data/profile.data.ts` (`PlayerProfile`, `Localized`); o dicionário de UI guarda só rótulos. Header em `src/app/core/layout/site-header/`; Hero em `src/app/features/hero/` (D-112, `docs/21` §11: a pessoa primeiro: etiqueta MC-01 + MODO CAMPANHA, foto real ao lado do H1, faixa de fatos contados iguais aos do speedrun, dois botões e ícones de GitHub / LinkedIn; a TV passa as capas dos outros cartuchos por cima do teaser e leva ao Inventário, `hero-covers`; fundo: a imagem aprovada do setup MC-01 usada direto num `<picture>` decorativo, com recorte próprio no mobile; config em `hero-scene.assets.ts`; sem cena montada; D-067, `docs/21` §7; **arte final com as peças oficiais** (D-086; harmonizada com o MC-001 da coleção em D-089, **Hero APPROVED / FROZEN**: não alterar salvo regressão objetiva; mestre 3344 × 1882 em `design/source/hero/hero-background.png`, derivados por `build-background.mjs`); tubo do CRT transparente com o teaser atrás da imagem, folga só lateral, sem clip-path, D-080; D-079: contrato em `docs/21` §8.2 para trocas futuras; nunca gerar imagens no repositório nem recompor os PNGs oficiais sobre a foto; Pixelify Sans com preload no `index.html`, fontes sem hash via `outputHashing: "bundles"`). Cena em `hero-scene`: sobre o vidro do CRT da imagem roda o **attract mode do SYSTEM HORIZON** (D-068, `docs/22`), **base técnica APPROVED / FROZEN** (engine, roteiro, timings, pause/play, 3 voltas, reduced motion, responsivo, arquitetura: não alterar sem regressão objetiva); **cenário final integrado** (4 camadas, paleta única de 16 cores, `sh-palette.gpl`); personagem **provisório** (quadros aprovados reduzidos 2:1, quadro 16 × 24, `docs/22` §13; versão definitiva pendente); pickups, HUD e MC-CART em pixel art gerada no repositório (`design/source/system-horizon/pixel/build-pickups.mjs`, `docs/22` §14); **teaser aprovado pelo Eduardo para a publicação** (2026-10-19, D-084); arte nova sempre se adapta ao contrato de `docs/22` §4 (mesmas dimensões, pivots e layout; validar cenário + personagem antes de pickups e MC-CART, §11); SYSTEM HORIZON jogável descartado (D-107, D-110); engine em `src/app/system-horizon/` (TypeScript puro: engine/world/scenes/control/content); textos da tela via `ui.systemHorizon`, em português na versão pt (D-084); pausa discreta + parada após 3 voltas; reduced motion/pausado = quadro-chave.
- Fases: 0 Foundation · 1 Visual Concept · 2 Design System · 3 Core Experience · 4 Career Content · 5 Game Feel · 6 Secrets · 7 Content · 8 Quality · 9 Release. Detalhes em `docs/09-roadmap.md`.

## Fluxo de trabalho

1. Ler os docs relevantes antes de começar.
2. Propor um plano curto e **pedir aprovação** para mudanças de fase, de direção visual ou de arquitetura.
3. Implementar em passos pequenos, sem overengineering e sem dependências desnecessárias.
4. Rodar build e testes antes de concluir.
5. Atualizar docs (roadmap, decisões, modelo de conteúdo) quando algo mudar.
6. Commits no padrão Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`...). Branch principal: `main`.
7. Em caso de dúvida sobre conteúdo real (datas, projetos, resultados): **perguntar ao Eduardo**, nunca preencher.
