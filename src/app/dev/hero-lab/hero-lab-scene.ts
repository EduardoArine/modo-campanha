import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { LocaleService } from '../../core/i18n';
import { HERO_BACKGROUND, HERO_CRT_GLASS } from '../../features/hero/hero-scene.assets';
import { INVENTORY_PROJECTS } from '../../features/project-inventory/inventory.projects';
import { InventoryRequest } from '../../features/project-inventory/inventory-request';
import { McIcon } from '../../shared/ui';
import { AttractPlayback } from '../../system-horizon/attract-playback';
import { quadTransform } from '../../system-horizon/screen-quad';
import { SystemHorizonScreen } from '../../system-horizon/system-horizon-screen';

/** Quanto tempo cada cartucho fica na tela: a demonstração do MC-001 dura mais que as capas. */
const TEASER_MS = 9000;
const COVER_MS = 3200;

/**
 * ⚠️ PROTÓTIPO DEV-ONLY: cópia da cena da Hero (`hero-scene`) em que a TV, além da demonstração
 * do SYSTEM HORIZON, passa as capas dos outros cartuchos (`covers`), como uma TV de vitrine.
 * Clicar na tela pede o cartucho ao Inventário. Com movimento reduzido ou pausado, nada troca.
 */
@Component({
  selector: 'app-hero-lab-scene',
  imports: [McIcon, SystemHorizonScreen],
  templateUrl: './hero-lab-scene.html',
  styleUrl: './hero-lab-scene.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroLabScene {
  /** Liga a troca de capas (versão B); desligada, é a cena atual. */
  readonly covers = input(false);

  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly background = HERO_BACKGROUND;
  protected readonly glass = HERO_CRT_GLASS;
  protected readonly playback = new AttractPlayback();
  protected readonly projects = inject(INVENTORY_PROJECTS);
  private readonly request = inject(InventoryRequest);
  private readonly slides = viewChild<ElementRef<HTMLElement>>('slides');

  /** Cartucho na tela: 0 = MC-001 (a demonstração); os demais mostram a capa. */
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.projects[this.index()]);
  protected readonly warp = signal<string | null>(null);

  constructor() {
    const win = inject(DOCUMENT).defaultView;
    const reduce = win?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (!reduce) this.playback.play();

    // Troca de capas: só tocando e com a opção ligada.
    effect((onCleanup) => {
      if (!this.covers() || !this.playback.playing() || !win) return;
      const ms = this.index() === 0 ? TEASER_MS : COVER_MS;
      const timer = win.setTimeout(
        () => this.index.update((i) => (i + 1) % this.projects.length),
        ms,
      );
      onCleanup(() => win.clearTimeout(timer));
    });

    // As capas seguem a mesma perspectiva do vidro que a demonstração.
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const element = this.slides()?.nativeElement;
      if (!element || !win || !('ResizeObserver' in win)) return;
      const observer = new ResizeObserver(() =>
        this.warp.set(quadTransform(element.clientWidth, element.clientHeight, this.glass)),
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected open(): void {
    this.request.load(this.current().id);
  }
}
