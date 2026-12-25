import { RenderMode, ServerRoute } from '@angular/ssr';

// Pré-renderização (D-098): a Home e as notas de atualização (D-108) saem em HTML no build, nos dois idiomas; o resto (redirecionamento
// e rotas de desenvolvimento) fica só no navegador.
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'en', renderMode: RenderMode.Prerender },
  { path: 'patch-notes', renderMode: RenderMode.Prerender },
  { path: 'en/patch-notes', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
