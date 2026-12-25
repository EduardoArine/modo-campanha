import { CampaignLogChapter, CampaignLogChapterEntry } from '../../models';

/** Marco como a seção o percorre: posição no capítulo e na campanha inteira (0, 1, 2...). */
export interface DiaryEntryView {
  entry: CampaignLogChapterEntry;
  index: number;
  order: number;
}

export interface DiaryChapterView {
  chapter: CampaignLogChapter;
  entries: readonly DiaryEntryView[];
}

/** Id do marco em aberto (o "?" depois do último marco do capítulo em andamento). */
export const OPEN_ENTRY = 'open';

/** Âncora de um marco na página (`#m-<id>`). */
export function entryAnchor(id: string): string {
  return `m-${id}`;
}

export function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function diaryView(chapters: readonly CampaignLogChapter[]): readonly DiaryChapterView[] {
  let order = 0;
  return chapters.map((chapter) => ({
    chapter,
    entries: chapter.entries.map((entry, index) => ({ entry, index, order: order++ })),
  }));
}
