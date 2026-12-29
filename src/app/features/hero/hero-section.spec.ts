import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { inventoryProjects, SKILL_LOADOUT } from '../../data';
import { INVENTORY_PROJECTS } from '../project-inventory/inventory.projects';
import { HeroSection } from './hero-section';

describe('HeroSection', () => {
  async function renderAt(url: string): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        // Como em produção: só os projetos publicados.
        { provide: INVENTORY_PROJECTS, useValue: inventoryProjects(false) },
      ],
    });
    const harness = await RouterTestingHarness.create(url);
    const fixture = TestBed.createComponent(HeroSection);
    await harness.fixture.whenStable();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('uses Eduardo Arine as the only h1, with the brand as a system label (D-112)', async () => {
    const el = await renderAt('/');
    const h1s = el.querySelectorAll('h1');

    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent).toBe('Eduardo Arine');
    expect(el.querySelector('.brand-display')).toBeNull();
    expect(el.querySelector('.eyebrow .brand')?.textContent).toBe('MODO CAMPANHA');
    expect(el.querySelector('.eyebrow .kind')?.textContent).toBe('· PORTFÓLIO PROFISSIONAL');
    expect(el.querySelector('.eyebrow .tag')?.textContent).toBe('MC-01');
  });

  it('shows the real photo and only counted facts (D-112)', async () => {
    const el = await renderAt('/');
    const photo = el.querySelector<HTMLImageElement>('.who .photo')!;
    const facts = Array.from(el.querySelectorAll('.facts li')).map((li) =>
      li.textContent?.replace(/\s+/g, ' ').trim(),
    );

    expect(photo.getAttribute('src')).toBe('assets/player/eduardo-arine-640.webp');
    expect(photo.getAttribute('alt')).toContain('Eduardo Arine');
    // Os mesmos fatos do speedrun: tempo de carreira, projetos publicados e habilidades aprovadas.
    expect(facts).toEqual([
      '10+ anos em tecnologia',
      `${inventoryProjects(false).length} projetos publicados`,
      `${SKILL_LOADOUT.reduce((n, g) => n + g.skills.length, 0)} habilidades`,
    ]);
  });

  it('renders the approved pt-BR copy and real links only', async () => {
    const el = await renderAt('/');
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('.actions a'));

    expect(el.querySelector('.role')?.textContent).toBe('Engenheiro de Software');
    expect(el.querySelector('.motto')?.textContent).toBe('XP real, sem personagem.');
    expect(links[0].getAttribute('href')).toBe('/#player-status');
    expect(links[0].classList).toContain('mc-action--primary');
    // Um único primary; GitHub e LinkedIn são ícones com nome acessível (D-112).
    expect(el.querySelectorAll('.mc-action--primary').length).toBe(1);
    expect(links.slice(1).map((a) => a.getAttribute('aria-label'))).toEqual([
      'GitHub (abre em nova aba)',
      'LinkedIn (abre em nova aba)',
    ]);
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '/#player-status',
      'https://github.com/EduardoArine',
      'https://www.linkedin.com/in/eduardoarine',
    ]);
    expect(el.textContent).not.toContain('Currículo');
  });

  it('renders the approved en copy', async () => {
    const el = await renderAt('/en');

    expect(el.querySelector('.eyebrow .kind')?.textContent).toBe('· PROFESSIONAL PORTFOLIO');
    expect(el.querySelector('.focus')?.textContent).toBe('Product • Applied AI • Gamification');
    expect(el.querySelector('.motto')?.textContent).toBe('Real XP. No persona.');
    expect(el.querySelector('.actions a')?.textContent).toContain('Explore the campaign');
    expect(el.querySelector('.actions a')?.getAttribute('href')).toBe('/en#player-status');
  });

  it('uses the approved background image directly, hidden from assistive technologies', async () => {
    const el = await renderAt('/');
    const frame = el.querySelector('app-hero-scene .frame')!;
    const images = frame.querySelectorAll('img');

    // D-067: uma única imagem de fundo, sem cena montada com renders separados.
    expect(frame.querySelector('picture')?.getAttribute('aria-hidden')).toBe('true');
    expect(images.length).toBe(1);
    // Tablet/desktop: a imagem inteira; mobile: recorte da mesma imagem, mais leve.
    expect(frame.querySelector('source')?.getAttribute('srcset')).toMatch(
      /background-640\.webp 640w, .*background-3344\.webp 3344w$/,
    );
    expect(images[0].getAttribute('src')).toBe('assets/hero/background-mobile-1200.webp');
    expect(images[0].getAttribute('alt')).toBe('');
    expect(frame.querySelectorAll('a, button, [tabindex]').length).toBe(0);
  });
});
