import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { LocaleService } from '../../core/i18n';
import { ModesService } from '../../core/modes/modes.service';
import { CommentarySection, DEV_COMMENTARY } from '../../data';

/**
 * Comentário do desenvolvedor de uma seção (D-106): um cartão logo acima da seção, só com o modo
 * ligado. Fica fora das seções (nenhuma seção congelada muda) e é texto comum, sem animação.
 */
@Component({
  selector: 'app-commentary-node',
  template: `
    @if (modes.commentary() && entry(); as item) {
      <aside class="mc-page-grid" [attr.aria-label]="ui().commentary.label">
        <div class="card">
          <p class="label">
            <span class="mark" aria-hidden="true"></span>{{ ui().commentary.label }}
            <span class="refs">{{ item.decisions.join(' · ') }}</span>
          </p>
          <p class="text">{{ locale.pick(item.text) }}</p>
        </div>
      </aside>
    }
  `,
  styleUrl: './commentary-node.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommentaryNode {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly modes = inject(ModesService);

  readonly section = input.required<CommentarySection>();
  protected readonly entry = computed(() =>
    DEV_COMMENTARY.find((item) => item.section === this.section()),
  );
}
