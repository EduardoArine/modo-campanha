import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { CAMPAIGN_LOG_CHAPTERS, SOCIAL_LINKS } from '../../data';
import { InventoryRequest } from '../project-inventory/inventory-request';
import { CampaignLogSection } from './campaign-log-section';
import { routeGeometry } from './diary-route';

// Diário de Campanha em rolagem (D-111) sobre a mesma fonte canônica (D-074): CAPÍTULO 00 — ORIGEM,
// CAPÍTULO 01 — DO CONTROLE AO CÓDIGO e CAPÍTULO 02 — DO CÓDIGO AO PRODUTO.
describe('CampaignLogSection (Diário de Campanha)', () => {
  let fixture: ComponentFixture<CampaignLogSection>;
  /** Callback do IntersectionObserver da seção, para simular a rolagem. */
  let onIntersect: ((entries: Partial<IntersectionObserverEntry>[]) => void) | null;

  beforeEach(() => {
    onIntersect = null;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: Partial<IntersectionObserverEntry>[]) => void) {
          onIntersect = callback;
        }
        observe(): void {}
        disconnect(): void {}
      },
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  async function renderAt(url: string): Promise<HTMLElement> {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create(url);
    fixture = TestBed.createComponent(CampaignLogSection);
    await harness.fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  const text = (root: Element, selector: string) =>
    root.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();
  const texts = (root: Element, selector: string) =>
    Array.from(root.querySelectorAll(selector)).map((el) =>
      el.textContent?.replace(/\s+/g, ' ').trim(),
    );
  const stories = (el: Element) => Array.from(el.querySelectorAll('app-diary-story'));
  const stages = (el: Element) => Array.from(el.querySelectorAll('app-diary-stage'));
  /** Simula a rolagem: o marco `id` cruza o meio da tela. */
  const read = (el: Element, id: string) => {
    onIntersect!([{ isIntersecting: true, target: el.querySelector(`[data-entry="${id}"]`)! }]);
    fixture.detectChanges();
  };
  const all = CAMPAIGN_LOG_CHAPTERS.flatMap((c) => c.entries);

  it('opens with the editorial header, the timeline and every chapter on the page', async () => {
    const el = await renderAt('/');

    expect(text(el, 'h2')).toBe('DIÁRIO DE CAMPANHA');
    expect(text(el, '.intro')).toMatch(/^Uma jornada real, dividida em capítulos/);
    expect(texts(el, 'app-diary-stage .name')).toEqual([
      'ORIGEM',
      'DO CONTROLE AO CÓDIGO',
      'DO CÓDIGO AO PRODUTO',
    ]);
    expect(text(el, 'app-diary-stage .signature')).toBe(
      'A campanha começou muito antes do código.',
    );
    expect(texts(el, 'app-diary-stage .eyebrow')).toEqual([
      'CAPÍTULO 00',
      'CAPÍTULO 01 · 2013 — 2017',
      'CAPÍTULO 02 · 2018 — ATUAL',
    ]);
    expect(text(stages(el)[1], '.context')).toBe('Tecnologia em Jogos Digitais · FATEC Americana');
    // O primeiro marco abre em leitura.
    expect(stories(el)[0].classList.contains('is-active')).toBe(true);
    expect(text(stages(el)[0], '.now')).toBe('MARCO 01 de 05 · Primeiro contato');
  });

  it('shows every story in full, in order, with nothing behind a button', async () => {
    const el = await renderAt('/');

    expect(stories(el).length).toBe(all.length);
    expect(el.querySelector('[hidden], [aria-expanded]')).toBeNull();
    stories(el).forEach((story, i) => {
      const entry = all[i];
      expect(text(story, 'h4')).toBe(entry.title['pt-BR']);
      expect(texts(story, '.text')).toEqual([...entry.story['pt-BR']]);
      expect(story.querySelectorAll('.refs a').length).toBe(entry.links?.length ?? 0);
      expect(story.querySelectorAll('.photos img').length).toBe(entry.photos?.length ?? 0);
      // O codinome aparece quando difere do título (D-098); igual, não se repete.
      const differs =
        !!entry.code && entry.code['pt-BR'].toLowerCase() !== entry.title['pt-BR'].toLowerCase();
      expect(text(story, '.code') ?? null).toBe(differs ? `· ${entry.code!['pt-BR']}` : null);
    });
    expect(text(stories(el)[0], '.num')).toBe('01');
    expect(text(stories(el)[0], 'app-campaign-when')).toBe('c. 1991');
  });

  it('gives every milestone its editorial image and every chapter its map (no placeholder left)', async () => {
    const el = await renderAt('/');
    expect(el.querySelectorAll('app-diary-stage .art').length).toBe(CAMPAIGN_LOG_CHAPTERS.length);
    stories(el).forEach((story, i) => {
      const image = story.querySelector<HTMLImageElement>('.image');
      expect(image?.getAttribute('src')).toBe(all[i].image?.src);
      expect(image?.alt).toBe(all[i].image?.alt['pt-BR']);
    });
  });

  it('places every milestone on the map with the same coordinates as the route', async () => {
    const el = await renderAt('/');
    CAMPAIGN_LOG_CHAPTERS.forEach((chapter, c) => {
      const pins = Array.from(stages(el)[c].querySelectorAll<HTMLElement>('.pin:not(.pin--open)'));
      expect(pins.map((p) => [parseFloat(p.style.left), parseFloat(p.style.top)])).toEqual(
        chapter.entries.map((e) => [e.map.x, e.map.y]),
      );
      const points = chapter.entries.map((e) => e.map);
      const { d } = routeGeometry(chapter.openNode ? [...points, chapter.openNode] : points);
      expect(stages(el)[c].querySelector('.line')?.getAttribute('d')).toBe(d);
    });
    // O mapa é decorativo: a navegação está na linha do tempo e a leitura, nas histórias.
    expect(stages(el)[0].querySelector('.map')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('follows the reading: the story in the middle of the screen lights the map, the route and the timeline', async () => {
    const el = await renderAt('/');
    const travelled = (c: number) =>
      1 - parseFloat(stages(el)[c].querySelector<SVGElement>('.travelled')!.style.strokeDashoffset);

    expect(travelled(0)).toBe(0);
    read(el, 'origin-ladybug-wish');
    expect(stories(el).map((s) => s.classList.contains('is-active'))).toEqual(
      all.map((e) => e.id === 'origin-ladybug-wish'),
    );
    expect(text(stages(el)[0], '.now')).toBe('MARCO 03 de 05 · O pedido à joaninha');
    expect(stages(el)[0].querySelectorAll('.pin.is-done').length).toBe(2);
    expect(travelled(0)).toBeGreaterThan(0);
    expect(travelled(0)).toBeLessThan(1);
    expect(travelled(1)).toBe(0);
    const current = el.querySelector('app-diary-ruler [aria-current="step"]');
    expect(current?.getAttribute('href')).toBe('/#m-origin-ladybug-wish');

    // Num capítulo adiante, os anteriores ficam com a rota inteira.
    read(el, 'eos');
    expect(travelled(0)).toBe(1);
    expect(travelled(1)).toBe(1);
    expect(text(stages(el)[2], '.now')).toBe(
      'MARCO 02 de 04 · Tecnologia em que cada minuto importa',
    );
    expect(stages(el)[0].querySelector('.now')).toBeNull();
  });

  it('offers a timeline with one link per milestone, in order, plus the open point', async () => {
    const el = await renderAt('/');
    const links = Array.from(el.querySelectorAll('app-diary-ruler .point'));
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      ...all.map((e) => `/#m-${e.id}`),
      '/#m-open',
    ]);
    expect(text(links[1], '.mc-visually-hidden')).toBe('MARCO 02: A escola das locadoras');
    expect(texts(el, 'app-diary-ruler .when')).toEqual(['c. 1991', '2013 — 2017', '2018 — ATUAL']);
    all.forEach((e) => expect(el.querySelector(`#m-${e.id}`)).not.toBeNull());
    expect(text(el, '.skip a')).toBe('Pular para o contato');
    expect(el.querySelector('.skip a')?.getAttribute('href')).toBe('/#final-checkpoint');
  });

  it('links each project milestone to its cartridge in the Inventory', async () => {
    const el = await renderAt('/');
    const request = TestBed.inject(InventoryRequest);
    const withProject = all.filter((e) => e.project);
    expect(withProject.map((e) => e.project)).toEqual([
      'mc-002',
      'mc-007',
      'mc-003',
      'mc-004',
      'mc-005',
      'mc-006',
    ]);
    expect(texts(el, 'app-diary-story .bridge button')).toEqual([
      'Inserir cartucho MC-002',
      'Inserir cartucho MC-007',
      'Inserir cartucho MC-003',
      'Inserir cartucho MC-004',
      'Inserir cartucho MC-005',
      'Inserir cartucho MC-006',
    ]);
    expect(request.cartridge()).toBeNull();
    el.querySelector<HTMLElement>('[data-entry="scoutevo"] .bridge button')!.click();
    expect(request.cartridge()).toEqual({ id: 'mc-003' });
  });

  it('closes each chapter: CHECKPOINT COMPLETE, or the open point that invites contact', async () => {
    const el = await renderAt('/');
    expect(texts(el, '.closing .kind')).toEqual(['MARCO CONCLUÍDO — 2017']);
    expect(texts(el, '.closing .closing-text')).toEqual(['A campanha estava apenas começando.']);

    const next = el.querySelector('.next')!;
    expect(text(next, '.kind')).toBe('MISSÃO ATUAL — EM ANDAMENTO');
    expect(text(next, 'h4')).toBe('Próximo marco: ?');
    const mail = SOCIAL_LINKS.find((l) => l.kind === 'email')!.url;
    expect(next.querySelector('a')?.getAttribute('href')).toBe(mail);
    expect(text(next, 'a')).toBe('Fale comigo');
    // O ponto em aberto existe no mapa e só acende quando a leitura chega a ele.
    const pin = stages(el)[2].querySelector('.pin--open')!;
    expect(pin.classList.contains('is-active')).toBe(false);
    read(el, 'open');
    expect(pin.classList.contains('is-active')).toBe(true);
    expect(next.classList.contains('is-active')).toBe(true);
  });

  it('shows no game metrics or invented status', async () => {
    const el = await renderAt('/');
    const content = (el.textContent ?? '').replace(/\s+/g, ' ');
    expect(content).not.toMatch(/\bXP\b|\bLV\b|%|CONCLUÍDO\b(?! —)|bloquead/i);
  });

  it('renders the en labels', async () => {
    const el = await renderAt('/en');
    expect(text(el, 'h2')).toBe('CAMPAIGN LOG');
    expect(text(stages(el)[0], '.name')).toBe('ORIGIN');
    expect(text(stages(el)[0], '.now')).toBe('CHECKPOINT 01 of 05 · First Contact');
    expect(text(el, '[data-entry="scoutevo"] .bridge button')).toBe('Insert cartridge MC-003');
    expect(text(el, '.next h4')).toBe('Next checkpoint: ?');
    expect(el.querySelector('app-diary-ruler .point')?.getAttribute('href')).toBe(
      '/en#m-origin-first-contact',
    );
  });
});
