import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';

import { LocaleService } from '../../core/i18n';
import { CampaignLogChapterEntry } from '../../models';
import { McAction, McIcon } from '../../shared/ui';
import { INVENTORY_PROJECTS } from '../project-inventory/inventory.projects';
import { CampaignWhen } from './campaign-when';
import { entryAnchor, pad } from './diary-view';

/**
 * História de um marco (D-111): inteira, na ordem da campanha, sem botão de abrir. Fotos reais e
 * fontes verificáveis logo abaixo do texto. Marco de projeto publicado no Inventário ganha a ponte
 * "Inserir cartucho" (o Diário conta o porquê; o cartucho, o quê).
 */
@Component({
  selector: 'app-diary-story',
  imports: [CampaignWhen, McAction, McIcon],
  templateUrl: './diary-story.html',
  styleUrl: './diary-story.scss',
  host: { '[class.is-active]': 'active()', '[attr.data-entry]': 'entry().id' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiaryStory {
  readonly entry = input.required<CampaignLogChapterEntry>();
  /** Posição no capítulo (0, 1, 2...). */
  readonly index = input.required<number>();
  readonly active = input(false);
  /** Pedido de inserir o cartucho do projeto deste marco (id do projeto). */
  readonly insert = output<string>();

  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  private readonly projects = inject(INVENTORY_PROJECTS);
  protected readonly anchor = entryAnchor;
  protected readonly pad = pad;

  protected readonly codename = computed(() => {
    const e = this.entry();
    const code = e.code && this.locale.pick(e.code);
    return code && code.toLowerCase() !== this.locale.pick(e.title).toLowerCase() ? code : null;
  });

  /** Só projetos que o Inventário realmente mostra (publicação aprovada). */
  protected readonly project = computed(
    () => this.projects.find((p) => p.id === this.entry().project) ?? null,
  );
}
