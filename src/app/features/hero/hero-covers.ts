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
import { INVENTORY_PROJECTS } from '../project-inventory/inventory.projects';
import { InventoryRequest } from '../project-inventory/inventory-request';
import { quadTransform, ScreenQuad } from '../../system-horizon/screen-quad';

/** Tempo de cada cartucho na TV: a demonstração do MC-001 fica mais que as capas. */
const TEASER_MS = 9000;
const COVER_MS = 3200;

/**
 * TV de vitrine da Hero (D-112): por cima da demonstração do SYSTEM HORIZON (que não muda), a tela
 * passa a ilustração do rótulo de cada um dos outros cartuchos publicados, na perspectiva do vidro
 * (`quad`). A tela inteira é um botão que leva ao Inventário com o cartucho em exibição. Só troca
 * com `playing`; pausado ou com movimento reduzido, fica na demonstração.
 */
@Component({
  selector: 'app-hero-covers',
  templateUrl: './hero-covers.html',
  styleUrl: './hero-covers.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCovers {
  readonly playing = input.required<boolean>();
  readonly quad = input.required<ScreenQuad>();

  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly projects = inject(INVENTORY_PROJECTS);
  private readonly request = inject(InventoryRequest);
  private readonly slides = viewChild.required<ElementRef<HTMLElement>>('slides');

  /** Cartucho na tela: 0 = o primeiro (MC-001, a demonstração); os demais mostram a capa. */
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.projects[this.index()]);
  protected readonly warp = signal<string | null>(null);

  constructor() {
    const win = inject(DOCUMENT).defaultView;

    effect((onCleanup) => {
      if (!this.playing() || !win || this.projects.length < 2) return;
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
      const element = this.slides().nativeElement;
      if (!win || !('ResizeObserver' in win)) return;
      const observer = new ResizeObserver(() =>
        this.warp.set(quadTransform(element.clientWidth, element.clientHeight, this.quad())),
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected open(): void {
    this.request.load(this.current().id);
  }
}
