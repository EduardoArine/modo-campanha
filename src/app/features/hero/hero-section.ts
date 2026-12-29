import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LocaleService } from '../../core/i18n';
import { ModesService } from '../../core/modes/modes.service';
import { PLAYER_PROFILE, SKILL_LOADOUT, SOCIAL_LINKS } from '../../data';
import { INVENTORY_PROJECTS } from '../project-inventory/inventory.projects';
import { McAction, McIcon } from '../../shared/ui';
import { HeroScene } from './hero-scene';

/**
 * Hero (Home Slice 01-B/C, D-037). 70% Concept 03-A + 30% 03-B.
 * D-112 (docs/21 §11): a pessoa abre a página. H1 = Eduardo Arine, o maior texto, com a foto real
 * ao lado; "MODO CAMPANHA" é etiqueta de sistema junto do MC-01; faixa de fatos contados (os mesmos
 * do speedrun); um primary, o speedrun e GitHub / LinkedIn como ícones.
 * Conteúdo vem do PlayerProfile e do dicionário; nenhum texto hardcoded.
 * D-067: o fundo é a imagem aprovada do setup MC-01, usada direto; D-068: o CRT da imagem roda o
 * attract mode do SYSTEM HORIZON (cena em HeroScene).
 */
@Component({
  selector: 'app-hero-section',
  imports: [RouterLink, McAction, McIcon, HeroScene],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSection {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly modes = inject(ModesService);
  protected readonly profile = PLAYER_PROFILE;
  /** Fatos contados: projetos publicados no Inventário e habilidades aprovadas do Arsenal. */
  protected readonly projects = inject(INVENTORY_PROJECTS);
  protected readonly skillCount = SKILL_LOADOUT.reduce((n, group) => n + group.skills.length, 0);

  /** Só links reais (GitHub, LinkedIn), como ícones. Currículo fica no header. */
  protected readonly socialLinks = SOCIAL_LINKS.filter(
    (link) => link.kind === 'github' || link.kind === 'linkedin',
  );
}
