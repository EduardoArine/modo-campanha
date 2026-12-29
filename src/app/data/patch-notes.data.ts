import { Localized } from '../core/i18n';

export interface PatchNote {
  /** Data da publicação (AAAA-MM-DD), como registrada em `docs/10-decisions.md`. */
  date: string;
  title: Localized;
  changes: readonly Localized[];
  /** Decisões que entraram nesta publicação. */
  decisions: readonly string[];
}

// Notas de atualização (D-108): uma entrada por publicação do site, da mais nova para a mais
// antiga. Só o que foi publicado de fato, com as datas e as decisões de docs/10-decisions.md.
// Ao publicar, acrescente a entrada no topo. Textos PROPOSTA, aguardando a revisão do Eduardo.
export const PATCH_NOTES: readonly PatchNote[] = [
  {
    date: '2026-12-29',
    decisions: ['D-112'],
    title: {
      'pt-BR': 'Hero com cara de portfólio',
      en: 'A Hero that reads like a portfolio',
    },
    changes: [
      {
        'pt-BR':
          'A primeira tela agora abre com a pessoa: nome como título, foto ao lado e "MODO CAMPANHA" como etiqueta do sistema.',
        en: 'The first screen now opens with the person: the name as the title, the photo beside it, and "MODO CAMPANHA" as the system label.',
      },
      {
        'pt-BR':
          'Faixa de fatos contados: tempo de carreira, projetos publicados e habilidades, os mesmos números do speedrun.',
        en: 'A strip of counted facts: years in tech, published projects, and skills, the same numbers as the speedrun.',
      },
      {
        'pt-BR':
          'A TV da mesa passa as capas dos cartuchos; clicar nela abre o projeto no Inventário.',
        en: 'The TV on the desk cycles through the cartridge covers; clicking it opens the project in the Inventory.',
      },
      {
        'pt-BR': 'Dois botões no lugar de quatro; GitHub e LinkedIn viraram ícones.',
        en: 'Two buttons instead of four; GitHub and LinkedIn became icons.',
      },
      {
        'pt-BR':
          'Correção no Diário: a barra que marca a história em leitura, a moldura das imagens e as linhas da linha do tempo agora aparecem.',
        en: 'Campaign Log fix: the bar marking the story being read, the image frames, and the timeline rules now show.',
      },
    ],
  },
  {
    date: '2026-12-25',
    decisions: ['D-106', 'D-108', 'D-109', 'D-111'],
    title: {
      'pt-BR': 'Diário em rolagem, speedrun e comentários',
      en: 'Scrolling journal, speedrun, and commentary',
    },
    changes: [
      {
        'pt-BR':
          'Diário de Campanha em rolagem: todas as histórias na página, com o mapa de cada capítulo acompanhando a leitura, uma linha do tempo e atalhos de ida e volta entre cada projeto e o seu cartucho.',
        en: 'Scrolling Campaign Log: every story on the page, with each chapter map following the reading, a timeline, and shortcuts both ways between each project and its cartridge.',
      },
      {
        'pt-BR': 'Speedrun: a campanha inteira em uma tela, para quem tem 30 segundos.',
        en: 'Speedrun: the whole campaign on one screen, for those with 30 seconds.',
      },
      {
        'pt-BR':
          'Comentários do desenvolvedor: um modo que mostra as decisões por trás de cada seção.',
        en: 'Developer commentary: a mode that shows the decisions behind each section.',
      },
      {
        'pt-BR': 'Novo título profissional: Engenheiro de Software, também no currículo em PDF.',
        en: 'New professional title: Software Engineer, also in the PDF résumé.',
      },
      {
        'pt-BR': 'Esta página de notas de atualização.',
        en: 'This patch notes page.',
      },
      {
        'pt-BR':
          'Correções no celular: os botões da capa do SYSTEM HORIZON cabem na tela do portátil, o botão dos comentários ficou menor e os pontos da linha do tempo do Diário ficaram maiores para o toque.',
        en: 'Phone fixes: the SYSTEM HORIZON cover buttons fit the handheld screen, the commentary button is smaller, and the Campaign Log timeline points are larger to tap.',
      },
    ],
  },
  {
    date: '2026-12-23',
    decisions: ['D-105'],
    title: { 'pt-BR': 'Filtro CRT', en: 'CRT filter' },
    changes: [
      {
        'pt-BR':
          'Um filtro leve de TV de tubo no site inteiro: linhas de varredura, bordas escurecidas e uma faixa que desce. Com movimento reduzido, a faixa não aparece.',
        en: 'A light tube-TV filter across the whole site: scanlines, darkened edges, and a band that rolls down. With reduced motion, the band does not appear.',
      },
    ],
  },
  {
    date: '2026-11-10',
    decisions: ['D-102'],
    title: { 'pt-BR': 'Passe de conteúdo', en: 'Content pass' },
    changes: [
      {
        'pt-BR': 'E-mail de contato na seção Contato.',
        en: 'Contact e-mail in the Contact section.',
      },
      {
        'pt-BR': 'Botão de pausa da demonstração maior, mais fácil de tocar.',
        en: 'Larger pause button on the demo, easier to tap.',
      },
      {
        'pt-BR': 'Traduções do Diário de Campanha revisadas.',
        en: 'Campaign Journal translations reviewed.',
      },
    ],
  },
  {
    date: '2026-10-24',
    decisions: ['D-096', 'D-097', 'D-098', 'D-099', 'D-100', 'D-101'],
    title: { 'pt-BR': 'Sétimo cartucho e currículo', en: 'Seventh cartridge and résumé' },
    changes: [
      {
        'pt-BR': 'Novo cartucho: MC-007 — 4Change, com o marco de 2016 no Diário.',
        en: 'New cartridge: MC-007 — 4Change, with the 2016 milestone in the Journal.',
      },
      {
        'pt-BR': 'Currículo em PDF, em português e inglês.',
        en: 'Résumé in PDF, in Portuguese and English.',
      },
      {
        'pt-BR': 'O Inventário já abre com o MC-001 encaixado no console.',
        en: 'The Inventory now opens with MC-001 already in the console.',
      },
      {
        'pt-BR': 'No celular, o dossiê do projeto abre em tela cheia.',
        en: 'On phones, the project dossier opens in full screen.',
      },
      {
        'pt-BR': 'Saíram três seções que repetiam o que já estava no Diário e nos cartuchos.',
        en: 'Three sections that repeated the Journal and the cartridges were removed.',
      },
      {
        'pt-BR': 'A página passou a chegar pronta do servidor, antes de o código carregar.',
        en: 'The page now arrives ready from the server, before the code loads.',
      },
    ],
  },
  {
    date: '2026-10-21',
    decisions: ['D-091', 'D-092', 'D-093', 'D-094', 'D-095'],
    title: { 'pt-BR': 'Diário por capítulos', en: 'Journal by chapters' },
    changes: [
      {
        'pt-BR': 'Diário de Campanha em capítulos, com um mapa e os marcos de cada um.',
        en: 'Campaign Journal in chapters, each with a map and its milestones.',
      },
      {
        'pt-BR': 'Arsenal de Habilidades interativo, com quatro especialidades.',
        en: 'Interactive Skill Loadout, with four specialties.',
      },
      {
        'pt-BR': 'A capa e o dossiê de cada projeto passaram para dentro da tela da TV.',
        en: 'Each project cover and dossier moved inside the TV screen.',
      },
      {
        'pt-BR': 'No celular, o console e a TV viram um portátil.',
        en: 'On phones, the console and the TV become a handheld.',
      },
    ],
  },
  {
    date: '2026-10-20',
    decisions: ['D-090'],
    title: { 'pt-BR': 'Lançamento', en: 'Launch' },
    changes: [
      {
        'pt-BR':
          'O Modo Campanha entrou no ar, em português e inglês, com seis cartuchos MC-CART no Inventário.',
        en: 'Modo Campanha went live, in Portuguese and English, with six MC-CART cartridges in the Inventory.',
      },
    ],
  },
];
