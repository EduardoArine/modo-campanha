import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { LocaleService } from '../../core/i18n';
import { CampaignLogChapter } from '../../models';
import { MAP_H, MAP_W, routeGeometry } from './diary-route';
import { pad } from './diary-view';

/**
 * Palco do capítulo (D-111): cabeçalho, mapa 16:9 e o marco em leitura. Fica preso enquanto as
 * histórias do capítulo passam; a rota se pinta até o marco em leitura. O mapa é decorativo: a
 * navegação está na linha do tempo e a leitura, nas histórias.
 */
@Component({
  selector: 'app-diary-stage',
  templateUrl: './diary-stage.html',
  styleUrl: './diary-stage.scss',
  host: { '[class]': '"tone-" + chapter().number' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiaryStage {
  readonly chapter = input.required<CampaignLogChapter>();
  /**
   * Marco em leitura dentro do capítulo: -1 antes dele, 0..n-1 num marco, n depois do último (o
   * ponto em aberto, quando o capítulo tem um).
   */
  readonly index = input.required<number>();

  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly viewBox = `0 0 ${MAP_W} ${MAP_H}`;
  protected readonly pad = pad;

  protected readonly entries = computed(() => this.chapter().entries);
  private readonly geometry = computed(() => {
    const points = this.entries().map((e) => e.map);
    const open = this.chapter().openNode;
    return routeGeometry(open ? [...points, open] : points);
  });
  protected readonly d = computed(() => this.geometry().d);
  /** Quanto da rota já foi percorrido (0–1). */
  protected readonly travelled = computed(() => {
    const stops = this.geometry().stops;
    const index = this.index();
    return index < 0 ? 0 : stops[Math.min(index, stops.length - 1)];
  });
  protected readonly now = computed(() => this.entries()[this.index()] ?? null);
}
