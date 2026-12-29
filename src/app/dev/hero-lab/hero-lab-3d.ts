import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

import { LocaleService } from '../../core/i18n';
import { INVENTORY_PROJECTS } from '../../features/project-inventory/inventory.projects';
import { InventoryRequest } from '../../features/project-inventory/inventory-request';
import { McAction, McIcon } from '../../shared/ui';
import { Cart3d } from './cart-3d';

/** Tempo de cada cartucho em destaque enquanto ninguém mexe. */
const STEP_MS = 4200;

/**
 * ⚠️ PROTÓTIPO DEV-ONLY: cena 3D da Hero com os cartuchos oficiais, em dois modos.
 * `shelf`: prateleira de locadora (lombadas) + o cartucho escolhido em destaque, que inclina com o
 * ponteiro. `ring`: os cartuchos em órbita, o da frente é o escolhido. Em ambos, a escolha avança
 * sozinha até o visitante interagir; com movimento reduzido ou pausado, fica parada.
 */
@Component({
  selector: 'app-hero-lab-3d',
  imports: [Cart3d, McAction, McIcon],
  templateUrl: './hero-lab-3d.html',
  styleUrl: './hero-lab-3d.scss',
  host: {
    '[class]': '"mode-" + mode()',
    '(pointermove)': 'tilt($event)',
    '(pointerleave)': 'rest()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroLab3d {
  readonly mode = input.required<'shelf' | 'ring'>();

  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly projects = inject(INVENTORY_PROJECTS);
  private readonly request = inject(InventoryRequest);
  private readonly win = inject(DOCUMENT).defaultView;
  private readonly reduced =
    this.win?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.projects[this.index()]);
  /** Avanço automático: para quando o visitante escolhe ou pausa. */
  protected readonly playing = signal(!this.reduced);
  /** Voltas acumuladas do anel (não volta para trás ao passar do último). */
  protected readonly turns = signal(0);
  protected readonly step = computed(() => 360 / this.projects.length);
  /** Inclinação pelo ponteiro, em graus. */
  protected readonly rx = signal(0);
  protected readonly ry = signal(0);

  constructor() {
    effect((onCleanup) => {
      if (!this.playing() || !this.win) return;
      this.index();
      const timer = this.win.setTimeout(() => this.move(1), STEP_MS);
      onCleanup(() => this.win?.clearTimeout(timer));
    });
  }

  /** Avança ou recua um cartucho (o anel gira pelo caminho mais curto). */
  protected move(delta: 1 | -1): void {
    const n = this.projects.length;
    this.index.update((i) => (i + delta + n) % n);
    this.turns.update((t) => t + delta);
  }

  protected choose(i: number): void {
    this.playing.set(false);
    const n = this.projects.length;
    let delta = (i - this.index() + n) % n;
    if (delta > n / 2) delta -= n;
    this.index.set(i);
    this.turns.update((t) => t + delta);
  }

  protected nudge(delta: 1 | -1): void {
    this.playing.set(false);
    this.move(delta);
  }

  protected open(): void {
    this.request.load(this.current().id);
  }

  protected tilt(event: PointerEvent): void {
    if (this.reduced || event.pointerType === 'touch') return;
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.ry.set(((event.clientX - box.left) / box.width - 0.5) * 36);
    this.rx.set(((event.clientY - box.top) / box.height - 0.5) * -18);
  }

  protected rest(): void {
    this.rx.set(0);
    this.ry.set(0);
  }

  /** Quão longe da frente o cartucho está no anel (0 = na frente). */
  protected distance(i: number): number {
    const n = this.projects.length;
    const d = Math.abs(i - this.index());
    return Math.min(d, n - d);
  }
}
