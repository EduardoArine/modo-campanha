import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LocaleService } from '../../core/i18n';
import { ModesService } from '../../core/modes/modes.service';
import { PLAYER_PROFILE, SOCIAL_LINKS } from '../../data';
import { McAction, McIcon } from '../../shared/ui';
import { HeroScene } from './hero-scene';

/**
 * Hero (Home Slice 01-B/C, D-037). 70% Concept 03-A + 30% 03-B.
 * H1 semântico = Eduardo Arine (D-026); "MODO CAMPANHA" é visualmente maior, sem ser o H1.
 * Conteúdo vem do PlayerProfile e do dicionário; nenhum texto hardcoded.
 * Refinamento D-063 (docs/21): eyebrow como etiqueta de sistema, motto com marcador e GitHub /
 * LinkedIn como ações secondary. D-067: o fundo é a imagem aprovada do setup MC-01, usada direto;
 * D-068: o CRT da imagem roda o attract mode do SYSTEM HORIZON (cena em HeroScene).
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

  /** Ações secundárias: só links reais (GitHub, LinkedIn). Currículo fica no header. */
  protected readonly socialLinks = SOCIAL_LINKS.filter(
    (link) => link.kind === 'github' || link.kind === 'linkedin',
  );
}
