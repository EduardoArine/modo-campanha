import { Injectable, signal } from '@angular/core';

/**
 * Pedido de fora do Inventário para carregar um cartucho (D-111): o Diário de Campanha pede o
 * projeto de um marco e o Inventário o insere e se mostra. Cada pedido é um objeto novo, para o
 * mesmo cartucho poder ser pedido de novo. Estado só da visita.
 */
@Injectable({ providedIn: 'root' })
export class InventoryRequest {
  readonly cartridge = signal<{ readonly id: string } | null>(null);

  load(id: string): void {
    this.cartridge.set({ id });
  }
}
