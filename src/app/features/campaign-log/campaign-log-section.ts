import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { LocaleService } from '../../core/i18n';
import { CAMPAIGN_LOG_CHAPTERS, CAMPAIGN_LOG_INTRO, SOCIAL_LINKS } from '../../data';
import { McAction, McIcon, McSectionHeader } from '../../shared/ui';
import { InventoryRequest } from '../project-inventory/inventory-request';
import { DiaryRuler } from './diary-ruler';
import { DiaryStage } from './diary-stage';
import { DiaryStory } from './diary-story';
import { DiaryChapterView, diaryView, entryAnchor, OPEN_ENTRY } from './diary-view';

/**
 * Diário de Campanha em rolagem (D-111; capítulos D-070–D-074). Todas as histórias na página, na
 * ordem; o palco de cada capítulo (mapa + rota) fica preso enquanto elas passam e a rota se pinta
 * até o marco em leitura. Uma única fonte de verdade: o marco que cruza o meio da tela. Sem
 * métricas, XP, medalhas ou cadeados.
 */
@Component({
  selector: 'app-campaign-log-section',
  imports: [McAction, McIcon, McSectionHeader, RouterLink, DiaryRuler, DiaryStage, DiaryStory],
  templateUrl: './campaign-log-section.html',
  styleUrl: './campaign-log-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CampaignLogSection {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  private readonly inventory = inject(InventoryRequest);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly window = inject(DOCUMENT).defaultView;

  protected readonly intro = CAMPAIGN_LOG_INTRO;
  protected readonly chapters = diaryView(CAMPAIGN_LOG_CHAPTERS);
  protected readonly mail = SOCIAL_LINKS.find((l) => l.kind === 'email')?.url ?? null;
  protected readonly open = OPEN_ENTRY;
  protected readonly anchor = entryAnchor;
  private readonly total = this.chapters.reduce((n, c) => n + c.entries.length, 0);

  /** Marco em leitura: o que cruza o meio da tela (`open` = o ponto em aberto do fim). */
  protected readonly active = signal<string>(this.chapters[0]?.entries[0]?.entry.id ?? '');
  /** Posição do marco em leitura na campanha inteira. */
  protected readonly order = computed(() => {
    const id = this.active();
    if (id === OPEN_ENTRY) return this.total;
    for (const c of this.chapters) {
      const hit = c.entries.find((e) => e.entry.id === id);
      if (hit) return hit.order;
    }
    return 0;
  });
  /** O observador de rolagem está ligado: só então as histórias fora do meio ficam discretas. */
  protected readonly live = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.window || !('IntersectionObserver' in this.window)) return;
      const observer = new IntersectionObserver(
        (entries) => {
          const hit = entries.find((e) => e.isIntersecting);
          const id = (hit?.target as HTMLElement | undefined)?.dataset['entry'];
          if (id) this.active.set(id);
        },
        // Uma faixa estreita no meio da tela: sempre um único marco em leitura.
        { rootMargin: '-45% 0px -45% 0px' },
      );
      this.host.nativeElement
        .querySelectorAll('[data-entry]')
        .forEach((element) => observer.observe(element));
      this.live.set(true);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** Marco em leitura dentro do capítulo: -1 antes dele; n (o total) depois do último. */
  protected indexIn(c: DiaryChapterView): number {
    const first = c.entries[0]?.order ?? 0;
    return Math.max(-1, Math.min(this.order() - first, c.entries.length));
  }

  /** Ponte com o Inventário: pede o cartucho do projeto (o Inventário insere e se mostra). */
  protected insert(project: string): void {
    this.inventory.load(project);
  }
}
