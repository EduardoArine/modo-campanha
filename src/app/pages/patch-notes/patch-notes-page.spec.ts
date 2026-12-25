import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { PATCH_NOTES } from '../../data';
import { PatchNotesPage } from './patch-notes-page';

describe('PatchNotesPage', () => {
  async function renderAt(url: string): Promise<HTMLElement> {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url, PatchNotesPage);
    return harness.routeNativeElement as HTMLElement;
  }

  it('lists every release, newest first, with real dates and decisions', () => {
    const dates = PATCH_NOTES.map((note) => note.date);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(new Set(dates).size).toBe(dates.length);
    for (const note of PATCH_NOTES) {
      expect(note.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(note.changes.length).toBeGreaterThan(0);
      expect(note.decisions.every((id) => /^D-\d{3}$/.test(id))).toBe(true);
    }
  });

  it('renders one entry per release with a machine-readable date, in Portuguese', async () => {
    const el = await renderAt('/patch-notes');

    expect(el.querySelector('h1')?.textContent).toContain('NOTAS DE ATUALIZAÇÃO');
    expect(el.querySelectorAll('.note').length).toBe(PATCH_NOTES.length);
    expect(el.querySelector('time')?.getAttribute('datetime')).toBe(PATCH_NOTES[0].date);
    expect(el.querySelector('time')?.textContent).toContain('de dezembro de 2026');
    expect(el.querySelector('.actions a')?.getAttribute('href')).toBe('/');
  });

  it('renders in English at /en/patch-notes, with its own title', async () => {
    const el = await renderAt('/en/patch-notes');

    expect(el.querySelector('h1')?.textContent).toContain('PATCH NOTES');
    expect(el.querySelector('time')?.textContent).toContain('December 25, 2026');
    expect(el.querySelector('.actions a')?.getAttribute('href')).toBe('/en');
    TestBed.tick();
    expect(document.title).toBe('Patch notes — Modo Campanha');
  });
});
