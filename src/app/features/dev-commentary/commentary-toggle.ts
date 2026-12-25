import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { LocaleService } from '../../core/i18n';
import { ModesService } from '../../core/modes/modes.service';
import { McAction } from '../../shared/ui';

/**
 * Liga e desliga os comentários do desenvolvedor (D-106). Botão fixo no canto inferior esquerdo,
 * com `aria-pressed` e o estado por forma e texto (não só cor): a marca é vazada quando desligado e
 * cheia, em losango, quando ligado; o texto LIGADO / DESLIGADO aparece a partir de md. No celular o rótulo visível é o curto; o nome
 * acessível é sempre o completo, que contém o curto.
 */
@Component({
  selector: 'app-commentary-toggle',
  imports: [McAction],
  template: `
    <button
      mcAction="secondary"
      type="button"
      [attr.aria-label]="ui().commentary.toggle"
      [attr.aria-pressed]="modes.commentary()"
      (click)="modes.commentary.set(!modes.commentary())"
    >
      <span class="mark" aria-hidden="true"></span>
      <span class="long">{{ ui().commentary.toggle }}</span>
      <span class="short">{{ ui().commentary.toggleShort }}</span>
      <span class="state">{{ modes.commentary() ? ui().commentary.on : ui().commentary.off }}</span>
    </button>
  `,
  styleUrl: './commentary-toggle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommentaryToggle {
  protected readonly ui = inject(LocaleService).ui;
  protected readonly modes = inject(ModesService);
}
