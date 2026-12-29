# Pendências — Modo Campanha

Lista viva do que falta decidir, aprovar ou fazer. Atualize ao concluir um item (marque `[x]` ou apague a linha).
Última atualização: 2026-12-29. O `CLAUDE.md` teve a seção de roadmap reescrita como "Estado atual e regras por área" (mesmas regras, sem o histórico, que fica em `docs/09` e `docs/10`).

## Para retomar em outra máquina

```bash
git switch main
git pull
npm ci          # obrigatório: entraram @angular/ssr e @angular/platform-server (D-098)
npm start       # http://localhost:4200 (dev, sem pré-renderização)
npm run build   # produção: pré-renderiza / e /en em dist/modo-campanha/browser
```

Estado: `main` publicada com a D-102 e o filtro CRT (D-105). Publicados em 2026-12-25: speedrun e comentários do desenvolvedor (D-106). Minijogos descartados (D-107): `feat/system-horizon-minigames` e `claude/gallant-franklin-ee6a0b` ficam como histórico. SYSTEM HORIZON interativo descartado (D-110): `feat/system-horizon-mvp` também fica como histórico.

## 1. Publicar (deploy)

- [x] Publicado em 2026-12-29: Hero com cara de portfólio (D-112): nome como título, foto, faixa de fatos, dois botões e a TV passando as capas dos cartuchos. Falta você conferir no ar, no computador e no celular.
- [ ] **Bordas do Diário**, na branch `fix/diary-borders`: quatro bordas usavam um token que não existe (`--mc-border`) e por isso **não eram desenhadas**. Com o token certo (`--mc-border-default`) aparecem a barra à esquerda de cada história (laranja na história ativa), a moldura das imagens e as linhas da linha do tempo e do palco compacto. Muda o visual publicado; falta o Eduardo aprovar para mesclar e publicar.
- [x] Publicado em 2026-12-25: linha do tempo do Diário com uma faixa por linha no celular (pontos maiores para o toque).
- [x] Publicado em 2026-12-25: link do cartucho de volta ao Diário ("Ler a história deste projeto no Diário de Campanha", abaixo da estação do Inventário; D-111). Falta você conferir no ar.
- [x] Publicado em 2026-12-25 (PR #21): Diário de Campanha em rolagem (D-111). Falta você conferir no ar e revisar: o texto do cartão "Próximo marco: ?" e os tons de luz por capítulo (filtro sobre a arte atual; mapas novos dependem de arte sua).
- [x] Publicado em 2026-12-25: botão dos comentários compacto no celular.
- [x] Publicado em 2026-12-25: título "Engenheiro de Software" e nova linha de foco (D-109), com os PDFs do currículo. Falta você conferir no ar.
- [x] Publicado em 2026-12-25: página de notas de atualização (D-108). Falta você conferir no ar.
- [x] Publicado em 2026-12-25 (PR #14): botões da capa do MC-001 no celular e verificação automática de PRs (`ci.yml`).
- [x] Publicado em 2026-12-25 (PR #12): speedrun e comentários do desenvolvedor (D-106). Falta você conferir no ar.
- [x] Publicado em 2026-12-23: filtro CRT leve no site inteiro (D-105). Falta você conferir no ar, no computador e no celular.
- [x] Publicado em 2026-11-10 (PR #9, commit `f727714`): passe de conteúdo da D-102 (aprovações, e-mail no Contato, pausa de 44 px na Hero, "10+ anos" só no Player Status, marco 04 com resumo próprio, traduções do Diário). Deploy concluído no GitHub Actions; falta você abrir o site no ar uma vez (não foi possível conferir daqui). O SYSTEM HORIZON jogável e os minijogos ficaram de fora.
- [x] Publicado em 2026-10-24 (PR #8, commit `3c6d7c9`): currículo em PDF (D-099), MC-007 — 4Change e o marco de 2016 no Diário (D-100), Inventário abrindo com o MC-001 encaixado (D-101). Conferido no ar: "07 CARTUCHOS" em `/` e `/en`, PDFs no idioma certo, sem erros nem rolagem lateral.
- [x] Publicado antes, no mesmo dia: D-094 a D-098 (commit `b316a0d`).

## 2. Aprovações formais (implementado e mergeado, falta o seu "aprovado")

- [x] Tudo aprovado pelo Eduardo em 2026-10-25 (D-102): Diário (D-091), Arsenal (D-092, com as frases), Inventário (D-093 a D-096) e revisão de UI/UX (D-098).

## 3. Decisões suas

- [x] **Currículo em PDF** (pt e en): no cabeçalho (≥ 1024 px) e no Contato (D-099).
- [x] **E-mail de contato** no Contato (D-102).
- [x] **Hero:** botão de pausa da demonstração com 44 px (D-102). A primeira tela do celular só com texto fica como está.
- [x] **MC-007 — 4Change (D-100):** conteúdo, inglês e arte do cartucho aprovados.
  - [x] imagem do marco de 2016 no Diário;
  - site da Arppen: dispensado.
- [ ] **Speedrun e comentários do desenvolvedor (D-106):** publicados; falta o seu "aprovado" depois de ver na página.
- [x] **Minijogos do SYSTEM HORIZON:** descartados (D-107).
- [x] **SYSTEM HORIZON interativo (D-103):** descartado (D-110); a branch fica como histórico.
- [ ] **Paco: 23 Horas para a Última Vela:** fica para depois (MC-008, quando você quiser).
- [ ] **FASE 6 (segredos):** sem decisão (não depende mais do SYSTEM HORIZON interativo, descartado em D-110).
- [ ] **Progress e XP de campanha:** proposta em `docs/26-progress-xp.md`, aguardando sua decisão.

## 4. Conteúdo (textos seus)

- [ ] **Título "Engenheiro de Software" (D-109):** os PDFs do currículo no site já foram ajustados; falta atualizar o arquivo-fonte do currículo (fora do repositório), o título no LinkedIn e passar o site no Post Inspector para renovar a prévia.

- [ ] **Notas de atualização (D-108):** revisar os textos de `src/app/data/patch-notes.data.ts` (pt e en). Publicadas em 2026-12-25. A cada publicação, acrescentar a entrada no topo.

- [ ] **Comentários do desenvolvedor (D-106):** revisar os seis textos de `src/app/data/commentary.data.ts` (pt e en); falam na sua voz.
- [ ] **Prova real dos projetos:** telas, vídeos e links que você puder publicar, por cartucho (o Aedes Revenge rodando seria o mais forte). Nada confidencial da Comunidade ON.

- [x] "10+ anos" só no Player Status (D-102).
- [x] Marco 04 do capítulo 02 com resumo próprio (D-102).
- [x] "facilities" fica na versão pt.
- [x] Traduções do Diário revisadas (D-102).

## 5. SYSTEM HORIZON

- [ ] Personagem definitivo (hoje provisório, `docs/22` §13).
- [x] MVP interativo: descartado (D-110).

## 6. Depois da publicação

- [x] Firefox e WebKit (motor do Safari) testados no Playwright; links externos conferidos (D-102).
- [ ] **Conferir num iPhone ou Mac** se o texto aparece no peso certo (no WebKit de teste ele ficou fino; ver D-102).
- [ ] Abrir no navegador o PDF do TCC no repositório da FATEC (o servidor não respondeu daqui).
- [ ] LinkedIn Post Inspector e envio do `sitemap.xml` ao Search Console (precisam da sua conta).
- [ ] Domínio próprio (opcional) e divulgação no LinkedIn.

## Referências

- Revisão de UI/UX (4 rodadas): notas finais UX 9 · visual 8,8 · acessibilidade 9,2 · conteúdo 8,5. O que separa de 10 depende dos itens das seções 3 e 4. Detalhes em `docs/10-decisions.md`, D-098.
- Roadmap completo: `docs/09-roadmap.md`. Decisões: `docs/10-decisions.md`.
