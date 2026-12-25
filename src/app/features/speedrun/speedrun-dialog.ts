import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';

import { LocaleService } from '../../core/i18n';
import { ModesService } from '../../core/modes/modes.service';
import { inventoryProjects, PLAYER_PROFILE, SKILL_LOADOUT, SOCIAL_LINKS } from '../../data';
import { McAction, McIcon } from '../../shared/ui';

/**
 * Speedrun (D-106): a campanha em uma tela, para quem tem pouco tempo. Um `<dialog>` modal com o
 * que já existe nos dados (perfil, projetos publicados, especialidades e contatos); nenhum texto
 * ou número novo. Abre pelo botão do Hero ou pelo endereço com `#speedrun`; Esc fecha.
 */
@Component({
  selector: 'app-speedrun-dialog',
  imports: [McAction, McIcon],
  templateUrl: './speedrun-dialog.html',
  styleUrl: './speedrun-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeedrunDialog {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly modes = inject(ModesService);
  protected readonly profile = PLAYER_PROFILE;

  /** Os mesmos projetos do Inventário (publicados e com arte). */
  protected readonly projects = inventoryProjects(false);
  protected readonly groups = SKILL_LOADOUT;
  protected readonly skillCount = SKILL_LOADOUT.reduce(
    (sum, group) => sum + group.skills.length,
    0,
  );

  protected readonly email = SOCIAL_LINKS.find((link) => link.kind === 'email');
  protected readonly resume = SOCIAL_LINKS.find((link) => link.kind === 'resume');
  protected readonly linkedin = SOCIAL_LINKS.find((link) => link.kind === 'linkedin');

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const el = this.dialog().nativeElement;
      const open = this.modes.speedrunOpen();
      if (open && !el.open) el.showModal?.();
      if (!open && el.open) el.close?.();
    });
    // Endereço compartilhável: `…/#speedrun` já abre a tela.
    afterNextRender(() => {
      if (globalThis.location?.hash === '#speedrun') this.modes.speedrunOpen.set(true);
    });
  }

  protected close(): void {
    this.modes.speedrunOpen.set(false);
  }
}
