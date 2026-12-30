# Modo Campanha

Uma carreira apresentada como uma campanha de videogame: desenvolvimento, IA, produtos digitais e gamificação.

> **XP real, sem personagem.**

[![A Hero do Modo Campanha: Eduardo Arine, Engenheiro de Software, ao lado de um console e uma TV de tubo](docs/readme-hero.jpg)](https://eduardoarine.github.io/modo-campanha/)

**No ar:** https://eduardoarine.github.io/modo-campanha/ · [English](https://eduardoarine.github.io/modo-campanha/en)

## Sobre

Portfólio profissional gamificado de **Eduardo Arine**, Engenheiro de Software com mais de 10 anos em tecnologia e formação em Tecnologia em Jogos Digitais.

Projetos viram cartuchos, a trajetória vira um diário de campanha e as competências formam um arsenal de habilidades. Tudo real, só que na linguagem dos games.

## Conceito

**Retro na linguagem. Moderno na experiência.**

A estética de videogames antigos (pixel art, cartuchos, TV de tubo, HUDs) dá identidade; a experiência segue padrões modernos de produto digital: rápida, legível, responsiva e acessível.

Visão completa em [docs/01-product-vision.md](docs/01-product-vision.md).

## Status

Publicado em https://eduardoarine.github.io/modo-campanha/, em pt-BR e inglês. A Home tem, nesta ordem:

- **Hero:** quem é o Eduardo, com a TV da mesa passando as capas dos projetos.
- **Player Status:** perfil, origem, campanha atual e foco.
- **Arsenal de Habilidades:** quatro especialidades, sem barras nem percentuais.
- **Inventário de Projetos:** sete cartuchos MC-CART (MC-001 a MC-007) que entram no console e abrem na TV.
- **Diário de Campanha:** a trajetória em três capítulos, em rolagem, com mapa e linha do tempo.
- **Contato:** GitHub, LinkedIn, currículo e e-mail.

Há ainda dois modos de leitura (o **speedrun**, a campanha em uma tela, e os **comentários do desenvolvedor**) e a página de [notas de atualização](https://eduardoarine.github.io/modo-campanha/patch-notes), com o que mudou a cada publicação.

O que está em aberto fica em [PENDENCIAS.md](PENDENCIAS.md).

## Stack

- Angular 22 (standalone components, signals), com a Home pré-renderizada no build
- TypeScript
- SCSS, com design system próprio (sem biblioteca de UI)
- Vitest
- GitHub Pages + GitHub Actions

## Roadmap

[docs/09-roadmap.md](docs/09-roadmap.md)

## Documentação

Toda a visão de produto, experiência, arquitetura e decisões está em [`/docs`](docs/):

1. [Visão do produto](docs/01-product-vision.md)
2. [Conceito de experiência](docs/02-experience-concept.md)
3. [Arquitetura de informação](docs/03-information-architecture.md)
4. [Direção visual](docs/04-visual-direction.md)
5. [Sistema de cartuchos](docs/05-project-cartridge-system.md)
6. [Arquitetura técnica](docs/06-technical-architecture.md)
7. [Modelo de conteúdo](docs/07-content-model.md)
8. [Easter eggs](docs/08-easter-eggs.md)
9. [Roadmap](docs/09-roadmap.md)
10. [Decisões](docs/10-decisions.md)
11. [MC Design System](docs/11-design-system.md)
12. [Home Slice 01](docs/12-home-slice-01.md)
13. [Home Slice 02](docs/13-home-slice-02.md)
14. [Content inventory](docs/14-content-inventory.md)
15. [Home Slice 03 — Campaign Log](docs/15-home-slice-03.md)
16. [Home Slice 04 — Achievements](docs/16-home-slice-04.md)
17. [Home Slice 05 — Final Checkpoint](docs/17-home-slice-05.md)
18. [Home Slice 06 — Current Main Quest](docs/18-home-slice-06.md)
19. [Home Slice 07 — Side Quests](docs/19-home-slice-07.md)
20. [Game Feel 01 — cartucho → CRT](docs/20-game-feel-01.md)
21. [Hero — refinamento de fidelidade](docs/21-hero-refinement.md)
22. [SYSTEM HORIZON — teaser da TV da Hero](docs/22-system-horizon-teaser.md)
23. [SYSTEM HORIZON — MVP interativo (descartado, histórico)](docs/23-system-horizon-mvp.md)
24. [Inventário de Projetos — experiência](docs/24-project-inventory-experience.md)
25. [Arsenal de Habilidades — Concept C](docs/25-skill-loadout-concept-c.md)
26. [Progress e XP de campanha (proposta)](docs/26-progress-xp.md)

As seções Achievements, Current Main Quest e Side Quests (documentos 16, 18 e 19) foram removidas da Home; os documentos ficam como histórico.

## Rodando localmente

Pré-requisitos: Node.js 24 (ou 22.22.3+) e npm.

```bash
git clone https://github.com/EduardoArine/modo-campanha.git
cd modo-campanha
npm install
npm start
```

Acesse `http://localhost:4200`.

Outros comandos:

```bash
npm run build             # build de produção (pré-renderiza a Home e as notas de atualização)
npm test -- --watch=false # testes
npx prettier --check "src/**/*.{ts,html,scss}"
```

Cada pull request para a `main` passa por Prettier, testes e build ([workflow](.github/workflows/ci.yml)).

```bash
npm run build:gh-pages    # build com o endereço do GitHub Pages
```

## Deploy

Publicação via **GitHub Pages** com GitHub Actions ([workflow](.github/workflows/deploy-pages.yml)), em `https://eduardoarine.github.io/modo-campanha/`.

O deploy é **manual**, por decisão: nada vai ao ar sem um disparo explícito.

1. Settings → Pages → Source: **GitHub Actions** (uma única vez).
2. Actions → **Deploy to GitHub Pages** → **Run workflow**.

Detalhes e adaptação para domínio próprio em [docs/06-technical-architecture.md](docs/06-technical-architecture.md#github-pages).

---

Built with Angular. No coins required.
