import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { LocaleService } from '../../core/i18n';
import { CAMPAIGN_LOG_CHAPTERS, SOCIAL_LINKS } from '../../data';
import { CampaignWhen } from '../../features/campaign-log/campaign-when';
import { ProjectInventorySection } from '../../features/project-inventory/project-inventory-section';
import { INVENTORY_PROJECTS } from '../../features/project-inventory/inventory.projects';
import { CampaignLogChapter, CampaignLogChapterEntry, CampaignLogMapPosition } from '../../models';
import { McAction, McIcon } from '../../shared/ui';
import { MAP_H, MAP_W, routeGeometry } from './diary-lab.geometry';

/** Marco do Diário → cartucho do Inventário que conta o mesmo projeto (ponte do protótipo). */
const CARTRIDGE_OF: Readonly<Record<string, string>> = {
  'fatec-aedes-revenge': 'mc-002',
  'fatec-ativvus-4change': 'mc-007',
  scoutevo: 'mc-003',
  eos: 'mc-004',
  axia: 'mc-005',
  'comunidade-on': 'mc-006',
};

/** Ponto em aberto depois do último marco do capítulo em andamento (posição só do protótipo). */
const OPEN_NODE: CampaignLogMapPosition = { x: 95, y: 44 };

/** Textos só do protótipo (dev-only, em português). Na versão final iriam para o dicionário. */
const LAB = {
  bar: 'PROTÓTIPO · Diário em rolagem · só no ambiente de desenvolvimento',
  intro:
    'Uma jornada real, do primeiro controle aos produtos de hoje. Role para percorrer o caminho; cada marco acende no mapa.',
  ruler: 'Linha do tempo da campanha',
  today: 'HOJE',
  insert: 'Inserir cartucho',
  insertHint: 'O lado técnico deste projeto está no Inventário.',
  openTitle: 'Próximo marco: ?',
  openText:
    'Este capítulo ainda está sendo escrito. Se alguma coisa desta jornada conversou com você, o próximo marco pode começar com uma mensagem sua.',
  openAction: 'Fale comigo',
  back: 'Voltar ao Diário',
  inventoryNote: 'Cartucho carregado a partir do Diário:',
} as const;

interface LabEntry {
  entry: CampaignLogChapterEntry;
  /** Posição global (0–14) e dentro do capítulo. */
  order: number;
  index: number;
  cartridge: string | null;
}

interface LabChapter {
  chapter: CampaignLogChapter;
  entries: readonly LabEntry[];
  d: string;
  stops: readonly number[];
  /** Fração da rota em que fica o último marco real (menor que 1 quando há ponto em aberto). */
  open: CampaignLogMapPosition | null;
}

/**
 * ⚠️ LABORATÓRIO DEV-ONLY do Diário de Campanha: protótipo de leitura em rolagem (mapa fixo, rota
 * que se desenha, histórias inteiras), linha do tempo, ponte com os cartuchos e ponto em aberto.
 * Usa o conteúdo real de `CAMPAIGN_LOG_CHAPTERS`, sem alterar a seção publicada. Só no build de
 * desenvolvimento.
 */
@Component({
  selector: 'app-diary-lab-page',
  imports: [CampaignWhen, McAction, McIcon, ProjectInventorySection],
  templateUrl: './diary-lab-page.html',
  styleUrl: './diary-lab-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      // O Inventário abre com o primeiro projeto encaixado: `?cart=mc-003` põe o pedido na frente.
      provide: INVENTORY_PROJECTS,
      useFactory: () => {
        const projects = inject(INVENTORY_PROJECTS, { skipSelf: true });
        const wanted = inject(ActivatedRoute).snapshot.queryParamMap.get('cart');
        const first = projects.find((p) => p.id === wanted);
        return first ? [first, ...projects.filter((p) => p !== first)] : projects;
      },
    },
  ],
})
export class DiaryLabPage {
  protected readonly locale = inject(LocaleService);
  protected readonly ui = this.locale.ui;
  protected readonly lab = LAB;
  protected readonly viewBox = `0 0 ${MAP_W} ${MAP_H}`;
  protected readonly mail = SOCIAL_LINKS.find((l) => l.kind === 'email')?.url ?? null;
  protected readonly projects = inject(INVENTORY_PROJECTS);
  private readonly route = inject(ActivatedRoute);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly view = inject(DOCUMENT).defaultView;
  /** Endereço desta página: com `<base href>`, um link só com `#` sairia para a Home. */
  protected readonly path = this.view?.location.pathname ?? '';
  protected readonly search = this.view?.location.search ?? '';

  /** Cartucho pedido pelo Diário (`?cart=`) e o marco de onde veio, para o caminho de volta. */
  protected readonly loaded = (() => {
    const id = this.route.snapshot.queryParamMap.get('cart');
    const project = this.projects.find((p) => p.id === id);
    const from = Object.keys(CARTRIDGE_OF).find((entry) => CARTRIDGE_OF[entry] === id);
    return project && from ? { project, from } : null;
  })();

  protected readonly chapters: readonly LabChapter[] = (() => {
    let order = 0;
    return CAMPAIGN_LOG_CHAPTERS.map((chapter) => {
      const open = chapter.ongoing ? OPEN_NODE : null;
      const points = chapter.entries.map((e) => e.map);
      const geometry = routeGeometry(open ? [...points, open] : points);
      return {
        chapter,
        entries: chapter.entries.map((entry, index) => ({
          entry,
          index,
          order: order++,
          cartridge: CARTRIDGE_OF[entry.id] ?? null,
        })),
        d: geometry.d,
        stops: geometry.stops,
        open,
      };
    });
  })();

  protected readonly all = this.chapters.flatMap((c) => c.entries);
  /** Marco em leitura (o que cruza o meio da tela); `open` = o ponto em aberto do fim. */
  protected readonly active = signal<string>(this.all[0].entry.id);
  protected readonly activeOrder = computed(() => {
    const id = this.active();
    return id === 'open' ? this.all.length : (this.all.find((e) => e.entry.id === id)?.order ?? 0);
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.view || !('IntersectionObserver' in this.view)) return;
      const observer = new IntersectionObserver(
        (entries) => {
          const hit = entries.find((e) => e.isIntersecting);
          if (hit) this.active.set((hit.target as HTMLElement).dataset['entry']!);
        },
        { rootMargin: '-45% 0px -45% 0px' },
      );
      this.host.nativeElement
        .querySelectorAll('[data-entry]')
        .forEach((element) => observer.observe(element));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** Quanto da rota do capítulo já foi percorrido (0–1), pelo marco em leitura. */
  protected travelled(c: LabChapter): number {
    const order = this.activeOrder();
    const first = c.entries[0].order;
    if (order < first) return 0;
    const index = Math.min(order - first, c.stops.length - 1);
    // Depois do capítulo, a rota fica inteira até o último marco real (o trecho em aberto não).
    return order - first >= c.entries.length && !c.open ? 1 : c.stops[index];
  }

  /** Marco em leitura, quando ele é deste capítulo. */
  protected current(c: LabChapter): LabEntry | null {
    return c.entries.find((e) => e.entry.id === this.active()) ?? null;
  }

  protected pad(n: number): string {
    return String(n).padStart(2, '0');
  }

  protected projectOf(id: string) {
    return this.projects.find((p) => p.id === id) ?? null;
  }
}
