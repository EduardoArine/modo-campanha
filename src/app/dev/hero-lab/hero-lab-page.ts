import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { LocaleService } from '../../core/i18n';
import { ModesService } from '../../core/modes/modes.service';
import { PLAYER_PROFILE, SKILL_LOADOUT, SOCIAL_LINKS } from '../../data';
import { HeroSection } from '../../features/hero/hero-section';
import { INVENTORY_PROJECTS } from '../../features/project-inventory/inventory.projects';
import { ProjectInventorySection } from '../../features/project-inventory/project-inventory-section';
import { SpeedrunDialog } from '../../features/speedrun/speedrun-dialog';
import { McAction, McIcon } from '../../shared/ui';
import { HeroLab3d } from './hero-lab-3d';
import { HeroLabScene } from './hero-lab-scene';

type Variant = 'atual' | 'a' | 'b' | 'c' | 'd';

/**
 * ⚠️ LABORATÓRIO DEV-ONLY da Hero: duas versões para comparar com a atual (`?v=atual|a|b`).
 * A: o nome como título, "MODO CAMPANHA" como etiqueta de sistema, faixa de fatos contados e só
 * dois botões. B: A + a foto real ao lado do nome + a TV passando as capas dos cartuchos.
 * Só dados já publicados; a Hero real não muda. Só no build de desenvolvimento.
 */
@Component({
  selector: 'app-hero-lab-page',
  imports: [
    RouterLink,
    McAction,
    McIcon,
    HeroSection,
    HeroLabScene,
    HeroLab3d,
    ProjectInventorySection,
    SpeedrunDialog,
  ],
  templateUrl: './hero-lab-page.html',
  styleUrl: './hero-lab-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroLabPage {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly modes = inject(ModesService);
  protected readonly profile = PLAYER_PROFILE;
  protected readonly projects = inject(INVENTORY_PROJECTS);
  protected readonly skillCount = SKILL_LOADOUT.reduce((n, group) => n + group.skills.length, 0);
  protected readonly socialLinks = SOCIAL_LINKS.filter(
    (link) => link.kind === 'github' || link.kind === 'linkedin',
  );
  protected readonly variants: readonly { id: Variant; label: string }[] = [
    { id: 'atual', label: 'Atual' },
    { id: 'a', label: 'Versão A' },
    { id: 'b', label: 'Versão B' },
    { id: 'c', label: 'C · Prateleira 3D' },
    { id: 'd', label: 'D · Carrossel 3D' },
  ];

  private readonly params = toSignal(inject(ActivatedRoute).queryParamMap);
  protected readonly variant = computed<Variant>(() => {
    const v = this.params()?.get('v');
    return v === 'atual' || v === 'b' || v === 'c' || v === 'd' ? v : 'a';
  });
}
