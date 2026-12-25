import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LocaleService } from '../../core/i18n';
import { SiteFooter } from '../../core/layout/site-footer/site-footer';
import { PATCH_NOTES } from '../../data';
import { McAction, McIcon } from '../../shared/ui';

/** Registro público de decisões, no repositório do projeto. */
const DECISION_LOG = 'https://github.com/EduardoArine/modo-campanha/blob/main/docs/10-decisions.md';

/**
 * Notas de atualização (D-108): o histórico de publicações do site, da mais nova para a mais
 * antiga. Página própria (`/patch-notes` e `/en/patch-notes`), só texto, pré-renderizada.
 */
@Component({
  selector: 'app-patch-notes-page',
  imports: [RouterLink, McAction, McIcon, SiteFooter],
  templateUrl: './patch-notes-page.html',
  styleUrl: './patch-notes-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatchNotesPage {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly decisionLog = DECISION_LOG;

  /** Datas por extenso no idioma da página (UTC: a data é um dia de calendário, sem hora). */
  protected readonly notes = computed(() => {
    const format = new Intl.DateTimeFormat(this.locale.locale(), {
      dateStyle: 'long',
      timeZone: 'UTC',
    });
    return PATCH_NOTES.map((note) => ({ ...note, label: format.format(new Date(note.date)) }));
  });
}
