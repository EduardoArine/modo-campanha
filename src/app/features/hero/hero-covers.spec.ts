import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { inventoryProjects } from '../../data';
import { INVENTORY_PROJECTS } from '../project-inventory/inventory.projects';
import { InventoryRequest } from '../project-inventory/inventory-request';
import { HERO_CRT_GLASS } from './hero-scene.assets';
import { HeroCovers } from './hero-covers';

// TV de vitrine da Hero (D-112): capas dos cartuchos publicados + atalho para o Inventário.
describe('HeroCovers', () => {
  const projects = inventoryProjects(false);

  async function render(url: string, playing: boolean) {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: INVENTORY_PROJECTS, useValue: projects }],
    });
    await RouterTestingHarness.create(url);
    const fixture = TestBed.createComponent(HeroCovers);
    fixture.componentRef.setInput('playing', playing);
    fixture.componentRef.setInput('quad', HERO_CRT_GLASS);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    return { el, fixture, detect: () => fixture.detectChanges() };
  }

  afterEach(() => vi.useRealTimers());

  it('renders one decorative cover per published cartridge after the first', async () => {
    const { el } = await render('/', false);
    const slides = el.querySelectorAll('.slide');

    expect(el.querySelector('.slides')?.getAttribute('aria-hidden')).toBe('true');
    expect(slides.length).toBe(projects.length - 1);
    expect(el.querySelectorAll('.slide.is-on').length).toBe(0);
    expect(Array.from(el.querySelectorAll('img')).every((img) => img.alt === '')).toBe(true);
  });

  it('names the screen button after the cartridge on screen and asks the Inventory for it', async () => {
    const { el } = await render('/', false);
    const button = el.querySelector<HTMLButtonElement>('button.hit')!;

    expect(button.getAttribute('aria-label')).toBe('Ver no Inventário: MC-001 SYSTEM HORIZON');
    button.click();
    expect(TestBed.inject(InventoryRequest).cartridge()?.id).toBe(projects[0].id);
  });

  it('cycles through the covers only while playing', async () => {
    vi.useFakeTimers();
    const paused = await render('/en', false);
    vi.advanceTimersByTime(60000);
    paused.detect();
    expect(paused.el.querySelectorAll('.slide.is-on').length).toBe(0);
    TestBed.resetTestingModule();

    const { el, detect } = await render('/en', true);
    TestBed.tick();
    vi.advanceTimersByTime(9000);
    detect();
    expect(el.querySelector('.slide.is-on .serial')?.textContent).toBe('MC-002');
    expect(el.querySelector('button.hit')?.getAttribute('aria-label')).toContain(
      'See in the Inventory: MC-002',
    );
  });
});
