import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LocaleService } from '../../i18n';
import { PLAYER_PROFILE } from '../../../data';

/**
 * Footer da Home (Home Slice 05-C, D-052). Renderizado pela HomePage logo depois do `</main>`,
 * não pelo shell: fecha a Home e fica fora do /dev/design-system sem lógica de rota.
 * Assinatura, copyright e um link de texto para as notas de atualização (D-108): sem ícones,
 * monograma ou linguagem de game. Também fecha a página de notas.
 */
@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly profile = PLAYER_PROFILE;
  /** Ano atual, calculado em runtime. */
  protected readonly year = new Date().getFullYear();
}
