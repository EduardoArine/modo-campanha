import { Routes } from '@angular/router';

// Rotas exclusivas de desenvolvimento. Só entram no build via `fileReplacements`
// (configuração `development`). Ver docs/06-technical-architecture.md.
const loadDesignSystem = () =>
  import('./design-system/design-system-page').then((m) => m.DesignSystemPage);

// Protótipo do Project Inventory (docs/24): checkpoint visual, nunca em produção.
const loadInventoryLab = () =>
  import('./inventory-lab/inventory-lab-page').then((m) => m.InventoryLabPage);

// Protótipo da Hero (duas versões para comparar com a atual): nunca em produção.
const loadHeroLab = () => import('./hero-lab/hero-lab-page').then((m) => m.HeroLabPage);

export const DEV_ROUTES: Routes = [
  { path: 'dev/design-system', loadComponent: loadDesignSystem },
  { path: 'en/dev/design-system', loadComponent: loadDesignSystem },
  { path: 'dev/inventory-lab', loadComponent: loadInventoryLab },
  { path: 'en/dev/inventory-lab', loadComponent: loadInventoryLab },
  { path: 'dev/hero-lab', loadComponent: loadHeroLab },
  { path: 'en/dev/hero-lab', loadComponent: loadHeroLab },
];
