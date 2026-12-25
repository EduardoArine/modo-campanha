import type { Localized } from '../core/i18n';

/** Período em anos reais de um capítulo. `end` ausente = ano único; `'present'` = até hoje. */
export interface CampaignLogPeriod {
  start: number;
  end?: number | 'present';
}

/**
 * Quando aconteceu um checkpoint de capítulo: ano confirmado ("2016"), intervalo confirmado, "desde"
 * (em aberto), ano aproximado ("c. 1991") ou aproximado entre dois anos informados ("c. 2020/2021"),
 * ou uma época descrita em texto, sem inventar ano ("Época do SNES"). Nunca um ano não confirmado.
 */
export type CampaignLogWhen =
  | { readonly year: number }
  | { readonly span: { readonly start: number; readonly end: number } }
  | { readonly since: number }
  | { readonly approx: number | readonly [number, number] }
  | { readonly era: Localized };

/** Fotografia pessoal real, como evidência documental de um checkpoint (não decoração). */
export interface CampaignLogPhoto {
  /** Maior derivado WebP; `srcset` lista todos. */
  src: string;
  srcset: string;
  width: number;
  height: number;
  /** Descrição objetiva do que a foto mostra. */
  alt: Localized;
}

/**
 * Tipo da referência externa (o rótulo vem do dicionário): lançamento institucional, publicação
 * científica, imprensa, registro bibliográfico ou documento acadêmico.
 */
export type CampaignLogLinkKind = 'launch' | 'paper' | 'press' | 'record' | 'academic';

/** Referência externa verificável de um checkpoint (abre em nova aba). */
export interface CampaignLogLink {
  kind: CampaignLogLinkKind;
  label: Localized;
  url: string;
  /** Contexto factual curto (ex.: autoria de um artigo que não é do Eduardo). */
  note?: Localized;
}

/**
 * Imagem do Diário de Campanha (D-091): cenário do capítulo (16:9) ou imagem editorial do marco
 * (3:2). Ausente = a interface mostra um placeholder discreto com a mesma proporção.
 */
export interface CampaignLogImage {
  src: string;
  srcset?: string;
  width: number;
  height: number;
}

/**
 * Posição do marco no mapa do capítulo (D-091), em % da arte 16:9 (0–100). A rota (SVG) e o nó
 * (botão) usam o mesmo sistema de coordenadas; a arte não traz rota nem nós desenhados.
 * Provisória até a arte aprovada de cada capítulo.
 */
export interface CampaignLogMapPosition {
  x: number;
  y: number;
  /** Lado do rótulo em relação ao nó (padrão: acima), para não cobrir a rota nem outro rótulo. */
  label?: 'above' | 'below';
}

/** Checkpoint dentro de um capítulo (docs/15 §13–§14). Relato pessoal real. */
export interface CampaignLogChapterEntry {
  id: string;
  /** Codinome de sistema do MC-01 (ex.: PRIMEIRO CONTATO / FIRST CONTACT); nomes próprios iguais. */
  code?: Localized;
  when: CampaignLogWhen;
  title: Localized;
  /**
   * Frase visível sem expandir. Regra: a primeira frase da história, literal. Exceção só com resumo
   * próprio aprovado pelo Eduardo (Comunidade ON, D-073), sem repetir a história.
   */
  summary: Localized;
  /** História completa, em parágrafos (aberta por "Ler a história completa"). */
  story: Localized<readonly string[]>;
  /** Fotos reais citadas na história, exibidas com ela. */
  photos?: readonly CampaignLogPhoto[];
  /** Documentos públicos que comprovam o checkpoint (ex.: o TCC no repositório da FATEC). */
  links?: readonly CampaignLogLink[];
  /** Onde o marco fica no mapa do capítulo (D-091). */
  map: CampaignLogMapPosition;
  /** Id do projeto do Inventário que este marco conta (D-111): liga a história ao cartucho. */
  project?: string;
  /** Imagem editorial do marco (3:2), no painel do Diário. Ausente = placeholder. */
  image?: CampaignLogImage & { alt: Localized };
}

/**
 * Capítulo do Campaign Log (D-070–D-074): um arco da trajetória real que agrupa checkpoints. Os
 * capítulos são todo o conteúdo do Campaign Log; não há linha profissional à parte.
 */
export interface CampaignLogChapter {
  id: string;
  /** Número do capítulo como rótulo (ex.: '00'). */
  number: string;
  /** Nome do capítulo (ex.: ORIGIN). Opcional: sem nome aprovado, o cabeçalho mostra só o número. */
  name?: Localized;
  /** Período real do capítulo, quando confirmado (ex.: 2013–2017). */
  period?: CampaignLogPeriod;
  /** Contexto do capítulo (curso, instituição), quando aprovado. */
  context?: Localized;
  /** Assinatura editorial do capítulo, quando aprovada. */
  signature?: Localized;
  entries: readonly CampaignLogChapterEntry[];
  /** Frase de fechamento após CHECKPOINT COMPLETE (o ano vem de `period.end`). */
  closing?: Localized;
  /** Capítulo ainda em andamento: o fechamento vira CURRENT QUEST — EM ANDAMENTO. */
  ongoing?: boolean;
  /**
   * Ponto em aberto depois do último marco (D-111): onde a rota continua, tracejada, até um "?".
   * Só em capítulo em andamento; não é um marco e não traz data nem conteúdo.
   */
  openNode?: CampaignLogMapPosition;
  /**
   * Cenário do mapa do capítulo (16:9, decorativo: a navegação é descrita em HTML). Também é a
   * prévia dos cards de capítulo (recorte por CSS). Ausente = placeholder (D-091).
   */
  map?: CampaignLogImage;
}
