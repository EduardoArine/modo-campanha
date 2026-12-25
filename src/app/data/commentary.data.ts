import { Localized } from '../core/i18n';

/** Seções da Home que têm comentário do desenvolvedor (D-106). */
export type CommentarySection =
  | 'hero'
  | 'player-status'
  | 'skill-loadout'
  | 'project-inventory'
  | 'campaign-log'
  | 'final-checkpoint';

export interface DevCommentary {
  section: CommentarySection;
  text: Localized;
  /** Decisões de `docs/10-decisions.md` em que o comentário se apoia. */
  decisions: readonly string[];
}

// Comentários do desenvolvedor (D-106). PROPOSTA, aguardando a aprovação do Eduardo: os textos
// falam na voz dele e só resumem decisões já registradas em docs/10-decisions.md; nenhum fato novo.
export const DEV_COMMENTARY: readonly DevCommentary[] = [
  {
    section: 'hero',
    decisions: ['D-067', 'D-080'],
    text: {
      'pt-BR':
        'Esta cena não é montada em código: é uma única imagem do setup MC-01. O tubo da TV é transparente e a demonstração do SYSTEM HORIZON roda por trás da imagem, por isso o reflexo do vidro fica por cima do jogo.',
      en: 'This scene is not assembled in code: it is a single image of the MC-01 setup. The TV tube is transparent and the SYSTEM HORIZON demo runs behind the image, which is why the glass reflection sits on top of the game.',
    },
  },
  {
    section: 'player-status',
    decisions: ['D-017', 'D-082'],
    text: {
      'pt-BR':
        'O primeiro desenho deste painel tinha um "LV 99". Saiu: nível inventado é personagem, e a regra aqui é XP real. Ficou o selo "XP 10+", que é um fato.',
      en: 'The first design of this panel had an "LV 99". It was removed: a made-up level is a persona, and the rule here is real XP. What stayed is the "XP 10+" badge, which is a fact.',
    },
  },
  {
    section: 'skill-loadout',
    decisions: ['D-041', 'D-092'],
    text: {
      'pt-BR':
        'Nenhuma habilidade tem porcentagem, barra ou estrela. "Angular 95%" não diz nada; a lista mostra só o que eu uso de verdade, em quatro especialidades.',
      en: 'No skill has a percentage, a bar, or stars. "Angular 95%" says nothing; the list shows only what I actually use, in four specialties.',
    },
  },
  {
    section: 'project-inventory',
    decisions: ['D-077', 'D-087', 'D-095'],
    text: {
      'pt-BR':
        'Escolher um cartucho não é o mesmo que inseri-lo: cada projeto é um objeto que você encaixa no console para a TV ligar. No celular, o console e a TV viram um portátil.',
      en: 'Picking a cartridge is not the same as inserting it: each project is an object you slot into the console so the TV turns on. On phones, the console and the TV become a handheld.',
    },
  },
  {
    section: 'campaign-log',
    decisions: ['D-091', 'D-097'],
    text: {
      'pt-BR':
        'O Diário não tem cadeado, estrela nem barra de progresso: nada aqui é desbloqueável, é a minha história em três capítulos. Três seções que repetiam este conteúdo saíram do site.',
      en: 'The Journal has no locks, stars, or progress bar: nothing here is unlockable, it is my story in three chapters. Three sections that repeated this content were removed from the site.',
    },
  },
  {
    section: 'final-checkpoint',
    decisions: ['D-053'],
    text: {
      'pt-BR':
        'Este site foi construído com IA no processo: em cada etapa um agente construía, outro revisava de forma independente, e eu decidia. São mais de cem decisões registradas no repositório, que é público.',
      en: 'This site was built with AI in the process: at each step one agent built, another reviewed independently, and I decided. There are over a hundred decisions recorded in the repository, which is public.',
    },
  },
];
