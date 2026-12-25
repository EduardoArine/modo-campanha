import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LocaleService } from '../../core/i18n';
import { CampaignWhen } from './campaign-when';
import { DiaryChapterView, entryAnchor, OPEN_ENTRY, pad } from './diary-view';

/**
 * Linha do tempo do Diário (D-111): uma faixa por capítulo e um ponto por marco, na ordem real.
 * Sem escala de anos (parte dos marcos só tem época). Cada ponto é um link para a história.
 */
@Component({
  selector: 'app-diary-ruler',
  imports: [CampaignWhen, RouterLink],
  templateUrl: './diary-ruler.html',
  styleUrl: './diary-ruler.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiaryRuler {
  readonly chapters = input.required<readonly DiaryChapterView[]>();
  /** Id do marco em leitura (ou `open`) e a posição dele na campanha. */
  readonly active = input.required<string>();
  readonly order = input.required<number>();

  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly open = OPEN_ENTRY;
  protected readonly anchor = entryAnchor;
  protected readonly pad = pad;
}
