import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { ModesService } from '../../core/modes/modes.service';
import { CAMPAIGN_LOG_CHAPTERS, inventoryProjects } from '../../data';
import { HomePage } from './home-page';

// O Diário usa a mesma fonte real em todos os ambientes (D-074). Conquistas, Missão principal
// atual e Missões secundárias saíram da Home (D-097).
const hasCampaignLog = CAMPAIGN_LOG_CHAPTERS.length > 0;

describe('HomePage', () => {
  it('should render only the built sections, in order', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const ids = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('main > * > section'),
    ).map((section) => section.id);

    expect(ids).toEqual([
      'hero',
      'player-status',
      'skill-loadout',
      'project-inventory',
      ...(hasCampaignLog ? ['campaign-log'] : []),
      'final-checkpoint',
    ]);
  });

  it('should end with the Final Checkpoint, with no raw placeholder titles', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    // O Final Checkpoint é sempre a última seção da Home (D-052).
    expect(el.querySelector('main')?.lastElementChild?.tagName).toBe(
      'APP-FINAL-CHECKPOINT-SECTION',
    );
    expect(el.querySelector('#achievements, #current-quest, #side-quests')).toBeNull();
  });

  it('should close the page with the footer right after main, outside it', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const main = el.querySelector('main')!;

    expect(main.nextElementSibling?.tagName).toBe('APP-SITE-FOOTER');
    // Depois do footer só vêm as camadas por cima da página (D-106), que não são conteúdo.
    const after = Array.from(el.children).slice(Array.from(el.children).indexOf(main) + 2);
    expect(after.map((node) => node.tagName)).toEqual([
      'APP-COMMENTARY-TOGGLE',
      'APP-SPEEDRUN-DIALOG',
    ]);
    expect(main.querySelector('footer')).toBeNull();
    expect(el.querySelectorAll('footer').length).toBe(1);
  });

  // Comentários do desenvolvedor (D-106): desligados por padrão; ligados, um por seção, acima dela.
  it('should show one developer commentary above each section only when the mode is on', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-commentary-node aside').length).toBe(0);

    const toggle = el.querySelector<HTMLButtonElement>('app-commentary-toggle button')!;
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    toggle.click();
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    const sections = el.querySelectorAll('main > * > section').length;
    expect(el.querySelectorAll('app-commentary-node aside').length).toBe(sections);
    // Cada comentário fica logo antes da seção dele; o Contato continua a última seção.
    for (const node of Array.from(el.querySelectorAll('app-commentary-node'))) {
      expect(node.nextElementSibling?.querySelector('section')).not.toBeNull();
    }
    TestBed.inject(ModesService).commentary.set(false);
  });

  // Speedrun (D-106): a tela resume o que já está nos dados, sem número digitado.
  it('should open the speedrun from the Hero with the published projects and the contact', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const modes = TestBed.inject(ModesService);
    expect(modes.speedrunOpen()).toBe(false);

    const open = Array.from(el.querySelectorAll<HTMLButtonElement>('#hero button')).find((button) =>
      button.textContent?.includes('Speedrun'),
    )!;
    open.click();
    expect(modes.speedrunOpen()).toBe(true);

    const dialog = el.querySelector('app-speedrun-dialog dialog')!;
    expect(dialog.querySelectorAll('.projects li').length).toBe(inventoryProjects(false).length);
    expect(dialog.querySelector('a[href^="mailto:"]')).not.toBeNull();
    modes.speedrunOpen.set(false);
  });

  it('should render texts in the locale of the URL', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/en', HomePage);
    expect(harness.routeNativeElement?.textContent).toContain('PROFESSIONAL PORTFOLIO');

    await harness.navigateByUrl('/');
    expect(harness.routeNativeElement?.textContent).toContain('PORTFÓLIO PROFISSIONAL');
  });
});
