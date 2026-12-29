// Dicionário de UI em pt-BR. Define a forma (`UiDictionary`) que o inglês precisa seguir.
// Tudo em português (D-084): inglês só em nomes próprios e identidade (MODO CAMPANHA, MC-01,
// MC-CART, SYSTEM HORIZON, XP, ONLINE, GitHub, LinkedIn). Nunca por hardcode.
// Textos humanos (cargo, resumo, motto, dados do Player Status) vivem em data/profile.data.ts.
export const UI_PT_BR = {
  meta: {
    title: 'Modo Campanha — Eduardo Arine',
    description:
      'Portfólio profissional de Eduardo Arine: carreira em desenvolvimento, IA, produtos digitais e gamificação apresentada como uma campanha de videogame.',
    // Texto alternativo da imagem de compartilhamento (og-image-pt-BR.png, D-085).
    imageAlt: 'Modo Campanha — Eduardo Arine, Engenheiro de Software, com o cartucho MC-001.',
  },
  language: {
    switcherLabel: 'Idioma',
    names: { 'pt-BR': 'Português', en: 'English' },
    short: { 'pt-BR': 'PT', en: 'EN' },
  },
  // Marca: símbolo (SVG decorativo, D-085) + wordmark.
  brand: {
    name: 'MODO CAMPANHA',
    // Contém o texto visível "MODO CAMPANHA" (WCAG 2.5.3); o símbolo é decorativo.
    homeLabel: 'Modo Campanha, voltar ao topo',
  },
  nav: {
    label: 'Navegação principal',
    about: 'Sobre',
    projects: 'Projetos',
    journey: 'Jornada',
    contact: 'Contato',
  },
  hero: {
    // O código MC-01 vem de crt.identification, numa etiqueta própria (D-063).
    eyebrow: 'PORTFÓLIO PROFISSIONAL',
    // Nome acessível da TV da Hero (D-112), seguido do código e do nome do cartucho.
    screenShortcut: 'Ver no Inventário:',
  },
  a11y: {
    newTab: '(abre em nova aba)',
    pdf: '(PDF, abre em nova aba)',
    skipToContent: 'Pular para o conteúdo',
  },
  cta: {
    explore: 'Explorar campanha',
    resume: 'Currículo',
    email: 'E-mail',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  status: {
    active: 'ATIVO',
    inProgress: 'EM ANDAMENTO',
  },
  playerCard: {
    player: 'JOGADOR 01',
    photoPlaceholder: 'FOTO DO EDUARDO',
    xpLabel: 'XP',
  },
  // Player Status (D-082): rótulos do painel; o conteúdo humano está em profile.data.ts.
  playerStatus: {
    subtitle: 'PERFIL DO JOGADOR // DADOS DA CAMPANHA ATUAL',
    systemLabel: 'Sistema',
    console: 'MC-01',
    brand: 'MODO CAMPANHA',
    online: 'ONLINE',
    journey: 'SOBRE A JORNADA',
    state: 'ESTADO ATUAL',
  },
  // Arsenal de Habilidades (Concept C, D-092): rótulos do Loadout; o conteúdo está em skills.data.ts.
  skillLoadout: {
    eyebrow: 'ESPECIALIDADES',
    lead: 'Selecione uma especialidade para explorar minhas principais habilidades.',
    specialties: 'Especialidades',
    viewAll: 'Ver todas as habilidades',
    back: 'Voltar ao arsenal',
    allTitle: 'TODAS AS HABILIDADES',
    skills: 'HABILIDADES',
  },
  cart: {
    system: 'MC-CART',
    artworkPlaceholder: 'ARTE DO PROJETO',
  },
  sections: {
    playerStatus: 'STATUS DO JOGADOR',
    skillLoadout: 'ARSENAL DE HABILIDADES',
    projectInventory: 'INVENTÁRIO DE PROJETOS',
    campaignLog: 'DIÁRIO DE CAMPANHA',
    finalCheckpoint: 'A CAMPANHA CONTINUA...',
  },
  inventory: {
    subtitle: 'Cartuchos coletados durante a campanha.',
    // Inserção física no MC-01 (H2, D-077). Estados do slot em linguagem de sistema; ações localizadas.
    insert: 'Inserir cartucho',
    eject: 'Ejetar cartucho',
    // Biblioteca MC-CART (D-087). "MC-CART" é nome próprio; o resto em português (D-084).
    collection: {
      title: 'BIBLIOTECA DE CARTUCHOS',
      count: 'CARTUCHOS',
      hint: 'Escolha um cartucho para explorar.',
      hintSwap: 'Escolher outro cartucho troca o que está inserido.',
      busy: 'Aguarde: trocando de cartucho.',
      select: 'Selecionar',
      insert: 'Inserir',
      swap: 'Trocar para',
      selected: 'SELECIONADO',
      inserted: 'INSERIDO',
      loading: 'CARREGANDO',
      isSelected: 'selecionado',
      isInserted: 'inserido',
      isLoading: 'carregando',
      previous: 'Cartuchos anteriores',
      next: 'Próximos cartuchos',
    },
    // H3 (D-093): capa e dossiê do projeto dentro do CRT.
    cover: {
      kind: 'PROJETO',
      explore: 'Explorar projeto',
    },
    toDiary: 'Ler a história deste projeto no Diário de Campanha',
    dossier: {
      back: 'Voltar à capa',
      library: 'Biblioteca',
      toLibrary: 'Voltar à biblioteca',
      nav: 'Seções do dossiê',
      pick: 'Seção do dossiê',
      previous: 'Anterior',
      next: 'Próxima',
      nextSection: 'Próxima seção',
      previousSection: 'Seção anterior',
      section: 'Seção',
      of: 'de',
      artCaption: 'ARTE DO CARTUCHO',
      evidence: 'EVIDÊNCIAS',
      sections: {
        about: 'Sobre o projeto',
        challenge: 'Problema',
        role: 'Minha contribuição',
        stack: 'Tecnologias',
        highlights: 'Marcos',
        learnings: 'Aprendizados',
        learningsEvidence: 'Aprendizados e evidências',
      },
    },
    slot: {
      empty: 'ENCAIXE VAZIO',
      loading: 'CARREGANDO',
      inserted: 'INSERIDO',
      ejecting: 'EJETANDO',
      unavailable: 'MC-01 INDISPONÍVEL',
    },
    teaser: {
      play: 'Reproduzir demonstração',
      // Rótulo curto da capa no vidro estreito (celular); o nome acessível segue o completo.
      playShort: 'Demonstração',
      pause: 'Pausar demonstração',
      unavailable: 'DEMONSTRAÇÃO INDISPONÍVEL',
    },
    experience: { available: 'disponível', inDevelopment: 'em desenvolvimento' },
    // Anúncios (role="status") nas transições; o READY é anunciado pelo foco.
    status: {
      loading: 'Carregando cartucho.',
      ejected: 'Cartucho ejetado.',
      teaserUnavailable: 'A demonstração não carregou. O dossiê do projeto continua disponível.',
      selected: 'Cartucho selecionado:',
      swapping: 'Trocando para',
      ready: 'pronto.',
    },
    fallback: 'A visualização do MC-01 não carregou. O case do projeto continua disponível abaixo.',
  },
  // Case do projeto, fora do CRT (D-077).
  projectCase: {
    challenge: 'PROBLEMA',
    role: 'MINHA CONTRIBUIÇÃO',
    stack: 'TECNOLOGIAS',
    highlights: 'MARCOS',
    learnings: 'APRENDIZADOS',
    evidence: 'EVIDÊNCIAS',
  },
  campaignLog: {
    present: 'ATUAL',
    since: 'DESDE',
    // Capítulos (docs/15 §13): rótulos de sistema em português (D-084).
    chapter: 'CAPÍTULO',
    checkpoint: 'MARCO',
    complete: 'MARCO CONCLUÍDO',
    ongoing: 'MISSÃO ATUAL — EM ANDAMENTO',
    approx: 'c.',
    links: {
      launch: 'LANÇAMENTO INSTITUCIONAL',
      paper: 'PUBLICAÇÃO CIENTÍFICA',
      press: 'IMPRENSA',
      record: 'REGISTRO BIBLIOGRÁFICO',
      academic: 'DOCUMENTO ACADÊMICO',
    },
    // Diário de Campanha em rolagem (D-111).
    diary: {
      chapterShort: 'CAP.',
      of: 'de',
      ruler: 'Linha do tempo da campanha',
      skip: 'Pular para o contato',
      insert: 'Inserir cartucho',
      insertHint: 'O lado técnico deste projeto está no Inventário de projetos.',
      // Ponto em aberto do último capítulo. PROPOSTA, aguardando a aprovação do Eduardo.
      openTitle: 'Próximo marco: ?',
      openText:
        'Este capítulo ainda está sendo escrito. Se alguma coisa desta jornada conversou com você, o próximo marco pode começar com uma mensagem sua.',
      openAction: 'Fale comigo',
    },
  },
  // Único detalhe MC-01 do encerramento (D-052).
  finalCheckpoint: {
    save: 'PROGRESSO SALVO',
  },
  // Speedrun (D-106): a campanha em uma tela. "SPEEDRUN" é termo de jogo usado como nome do modo.
  speedrun: {
    open: 'Speedrun · 30 s',
    code: 'SPEEDRUN',
    title: 'A campanha em 30 segundos',
    factProjects: 'projetos publicados',
    factSkills: 'habilidades',
    specialties: 'ESPECIALIDADES',
    contact: 'Fale comigo',
    full: 'Ver a campanha completa',
    close: 'Fechar',
  },
  // Comentários do desenvolvedor (D-106): rótulos; os textos estão em data/commentary.data.ts.
  commentary: {
    toggle: 'Comentários do desenvolvedor',
    toggleShort: 'Comentários',
    on: 'LIGADO',
    off: 'DESLIGADO',
    label: 'COMENTÁRIO DO DESENVOLVEDOR',
  },
  // Notas de atualização (D-108): rótulos da página; as entradas estão em data/patch-notes.data.ts.
  patchNotes: {
    metaTitle: 'Notas de atualização — Modo Campanha',
    title: 'NOTAS DE ATUALIZAÇÃO',
    intro:
      'O que mudou no Modo Campanha a cada publicação, da mais nova para a mais antiga. Cada entrada aponta para as decisões registradas no repositório.',
    decisions: 'Decisões',
    back: 'Voltar à campanha',
    log: 'Registro de decisões no GitHub',
    link: 'Notas de atualização',
  },
  // Footer da Home (05-C): nome do site no copyright, em caixa normal (a marca do header é caixa alta).
  footer: {
    siteName: 'Modo Campanha',
  },
  crt: {
    regionLabel: 'Visualizador de projetos',
    empty: 'INSIRA UM CARTUCHO',
    loading: 'CARREGANDO CARTUCHO...',
    identification: 'MC-01',
  },
  // SYSTEM HORIZON (D-068, localizado em D-084): textos da tela em português; o título é nome
  // próprio. Os itens repetem os grupos do Arsenal de Habilidades.
  systemHorizon: {
    player: 'JOGADOR 01',
    items: { build: 'CONSTRUÇÃO', product: 'PRODUTO', ai: 'IA', gameDna: 'DNA DE GAMES' },
    title: 'SYSTEM HORIZON',
    unlocked: 'CAMPANHA LIBERADA',
    continues: 'A CAMPANHA CONTINUA...',
    pause: 'Pausar demonstração',
    play: 'Reproduzir demonstração',
  },
};

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

/** Forma obrigatória de qualquer dicionário de UI. */
export type UiDictionary = Widen<typeof UI_PT_BR>;
