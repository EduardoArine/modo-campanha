import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { LocaleService } from '../../core/i18n';
import { Project } from '../../models';

/**
 * ⚠️ PROTÓTIPO DEV-ONLY: cartucho MC-CART como caixa 3D em CSS (sem biblioteca). A frente é o
 * render oficial do cartucho; fundo, laterais e lombada são planos lisos com as cores do tema. A
 * lombada (lado esquerdo) traz o código e o nome, para a prateleira. Decorativo: quem usa dá o
 * nome acessível.
 */
@Component({
  selector: 'app-cart-3d',
  template: `
    @let p = project();
    @if (p.cartridge.renders?.front; as front) {
      <img class="face front" [src]="front.src" [attr.srcset]="front.srcset" sizes="380px" alt="" />
    }
    <span class="face back"></span>
    <span class="face spine">
      <span class="serial">{{ p.serial }}</span>
      <span class="title">{{ title() }}</span>
    </span>
    <span class="face side"></span>
    <span class="face top"></span>
    <span class="face bottom"></span>
  `,
  styleUrl: './cart-3d.scss',
  host: { 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cart3d {
  readonly project = input.required<Project>();
  private readonly locale = inject(LocaleService);
  protected readonly title = computed(() => this.locale.pick(this.project().title));
}
