import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'catalog',
  },
  {
    path: 'catalog',
    loadComponent: () =>
      import('@features/catalog/catalog.page').then((m) => m.CatalogPageComponent),
    title: 'Loot & Play — Catalogo',
  },
  {
    path: 'novita',
    loadComponent: () =>
      import('@features/new-releases/new-releases.page').then((m) => m.NewReleasesPageComponent),
    title: 'Loot & Play — Novità',
  },
  {
    path: 'classifiche',
    loadComponent: () =>
      import('@features/rankings/rankings.page').then((m) => m.RankingsPageComponent),
    title: 'Loot & Play — Classifiche',
  },
  {
    path: 'eventi',
    loadComponent: () =>
      import('@features/events/events.page').then((m) => m.EventsPageComponent),
    title: 'Loot & Play — Eventi',
  },
  {
    path: '**',
    redirectTo: 'catalog',
  },
];
