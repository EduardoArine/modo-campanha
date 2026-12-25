import { Injectable, signal } from '@angular/core';

/**
 * Modos de leitura da Home (D-106): o speedrun (a campanha em uma tela) e os comentários do
 * desenvolvedor. Estado só da visita: nada é guardado no navegador.
 */
@Injectable({ providedIn: 'root' })
export class ModesService {
  readonly speedrunOpen = signal(false);
  readonly commentary = signal(false);
}
