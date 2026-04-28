import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { PulseDotComponent } from '@shared/ui/atoms/pulse-dot';
import { SidebarComponent } from '@shared/ui/organisms/sidebar';
import { HeroComponent } from '@shared/ui/organisms/hero';
import { TickerComponent } from '@shared/ui/organisms/ticker';
import { TrendingRowComponent } from '@shared/ui/organisms/trending-row';
import { GameCardComponent } from '@shared/ui/organisms/game-card';

import { CatalogStore } from '@core/state/catalog.store';
import { DrawerStore } from '@core/state/drawer.store';
import { UIStore } from '@core/state/ui.store';

import type {
  CatalogFilters,
  Game,
  GridDensity,
  HoverMode,
} from '@domain/game.model';
import { syntheticStats, spanFor } from '@domain/stats';

interface ActiveChip {
  readonly key: string;
  readonly label: string;
  readonly clear: () => void;
}

@Component({
  selector: 'lp-catalog-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    PulseDotComponent,
    SidebarComponent,
    HeroComponent,
    TickerComponent,
    TrendingRowComponent,
    GameCardComponent,
  ],
  template: `
    <lp-sidebar
      [allGames]="games()"
      [filters]="filters()"
      [totalCount]="games().length"
      [source]="store.source()"
      (toggleGenre)="onToggleGenre($event)"
      (togglePlatform)="onTogglePlatform($event)"
      (minRatingChange)="onMinRating($event)"
      (clear)="onClearFilters()"
    />
    <main class="lp-content">
      @if (showTicker()) {
        <lp-ticker [games]="games()" />
      }
      @if (showHero() && heroGames().length > 0) {
        <lp-hero
          [games]="heroGames()"
          [wished]="heroWished()"
          (open)="onOpen($event)"
          (toggleWish)="onToggleWish($event)"
        />
      }
      @if (showTrending() && trending().length > 0) {
        <lp-trending-row [games]="trending()" (open)="onOpen($event)" />
      }

      <div class="lp-toolbar">
        <span class="lp-toolbar-h">Catalogo</span>
        <span class="lp-toolbar-c">
          <b>{{ filtered().length.toLocaleString('it-IT') }}</b> di {{ games().length.toLocaleString('it-IT') }} titoli
        </span>
        <span class="lp-source-pill">
          <lp-pulse-dot />
          {{ store.source() === 'live' ? 'API · LIVE' : 'API · CACHE' }}
        </span>
      </div>

      @if (chips().length > 0) {
        <div class="lp-active-filters">
          @for (chip of chips(); track chip.key) {
            <span class="lp-active-chip">
              {{ chip.label }}
              <button type="button" (click)="chip.clear()" aria-label="Rimuovi filtro">
                <lp-icon name="close" [size]="10" />
              </button>
            </span>
          }
        </div>
      }

      @if (filtered().length === 0) {
        <div class="lp-empty">
          <h3>Nessun risultato</h3>
          <p>Prova ad allargare i filtri o a cambiare query.</p>
        </div>
      } @else if (layout() === 'list') {
        <div class="lp-list">
          @for (game of filtered(); track game.id) {
            <lp-game-card
              [game]="game"
              span="list"
              [wished]="store.isWished(game.id)"
              [hoverMode]="hoverMode()"
              (open)="onOpen($event)"
              (toggleWish)="onToggleWish($event)"
            />
          }
        </div>
      } @else {
        <div class="lp-grid">
          @for (game of filtered(); track game.id) {
            <lp-game-card
              [game]="game"
              [span]="spanFor(game)"
              [wished]="store.isWished(game.id)"
              [hoverMode]="hoverMode()"
              (open)="onOpen($event)"
              (toggleWish)="onToggleWish($event)"
            />
          }
        </div>
      }
    </main>
  `,
  host: { class: 'lp-main' },
})
export class CatalogPageComponent {
  protected readonly store = inject(CatalogStore);
  protected readonly ui = inject(UIStore);
  readonly #drawer = inject(DrawerStore);

  readonly query = this.ui.query;
  readonly sort = this.ui.sort;
  readonly layout = this.ui.layout;
  readonly density = signal<GridDensity>('balanced');
  readonly hoverMode = signal<HoverMode>('slider');
  readonly showHero = signal(true);
  readonly showTrending = signal(true);
  readonly showTicker = signal(true);

  readonly filters = signal<CatalogFilters>({
    genres: new Set<string>(),
    platforms: new Set<string>(),
    minRating: 0,
  });

  protected readonly games = this.store.games;

  protected readonly filtered = computed<readonly Game[]>(() => {
    let list = this.games().slice();
    const q = this.query().trim().toLowerCase();
    const f = this.filters();
    const s = this.sort();

    if (q) {
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.publisher.toLowerCase().includes(q) ||
          g.genre.toLowerCase().includes(q) ||
          g.developer.toLowerCase().includes(q),
      );
    }
    if (f.genres.size > 0) list = list.filter((g) => f.genres.has(g.genre));
    if (f.platforms.size > 0) {
      list = list.filter((g) => {
        const p = g.platform.toLowerCase();
        for (const sel of f.platforms) {
          const lower = sel.toLowerCase();
          if (lower.includes('windows') && (p.includes('windows') || p.includes('pc'))) return true;
          if (lower.includes('browser') && (p.includes('browser') || p.includes('web'))) return true;
        }
        return false;
      });
    }
    if (f.minRating > 0) {
      list = list.filter((g) => syntheticStats(g).rating >= f.minRating);
    }
    if (s === 'alpha') list.sort((a, b) => a.title.localeCompare(b.title));
    else if (s === 'new')
      list.sort(
        (a, b) =>
          new Date(b.release_date || 0).getTime() - new Date(a.release_date || 0).getTime(),
      );
    else if (s === 'rating')
      list.sort((a, b) => syntheticStats(b).rating - syntheticStats(a).rating);
    return list;
  });

  protected readonly trending = computed<readonly Game[]>(() =>
    this.games()
      .map((g) => ({ g, s: syntheticStats(g) }))
      .filter((x) => x.s.trending)
      .sort((a, b) => b.s.playersOnline - a.s.playersOnline)
      .slice(0, 4)
      .map((x) => x.g),
  );

  protected readonly heroGames = computed<readonly Game[]>(() =>
    this.games()
      .filter((g) => (g.screenshots?.length ?? 0) > 0)
      .slice(0, 5),
  );

  protected readonly heroWished = computed(() => {
    const first = this.heroGames()[0];
    return first ? this.store.isWished(first.id) : false;
  });

  protected readonly chips = computed<readonly ActiveChip[]>(() => {
    const out: ActiveChip[] = [];
    const f = this.filters();
    f.genres.forEach((g) =>
      out.push({
        key: 'g:' + g,
        label: g,
        clear: () =>
          this.filters.update((curr) => {
            const n = new Set(curr.genres);
            n.delete(g);
            return { ...curr, genres: n };
          }),
      }),
    );
    f.platforms.forEach((p) =>
      out.push({
        key: 'p:' + p,
        label: p,
        clear: () =>
          this.filters.update((curr) => {
            const n = new Set(curr.platforms);
            n.delete(p);
            return { ...curr, platforms: n };
          }),
      }),
    );
    if (f.minRating > 0) {
      out.push({
        key: 'r',
        label: `Rating ≥ ${f.minRating}`,
        clear: () =>
          this.filters.update((curr) => ({ ...curr, minRating: 0 })),
      });
    }
    if (this.query().trim()) {
      out.push({
        key: 'q',
        label: `"${this.query().trim()}"`,
        clear: () => this.query.set(''),
      });
    }
    return out;
  });

  protected onOpen(game: Game): void {
    this.#drawer.open(game);
  }
  protected onToggleWish(id: number): void {
    this.store.toggleWish(id);
  }
  protected onToggleGenre(g: string): void {
    this.filters.update((f) => {
      const n = new Set(f.genres);
      if (n.has(g)) n.delete(g);
      else n.add(g);
      return { ...f, genres: n };
    });
  }
  protected onTogglePlatform(p: string): void {
    this.filters.update((f) => {
      const n = new Set(f.platforms);
      if (n.has(p)) n.delete(p);
      else n.add(p);
      return { ...f, platforms: n };
    });
  }
  protected onMinRating(value: number): void {
    this.filters.update((f) => ({ ...f, minRating: value }));
  }
  protected onClearFilters(): void {
    this.filters.set({
      genres: new Set<string>(),
      platforms: new Set<string>(),
      minRating: 0,
    });
  }
  protected spanFor(game: Game): ReturnType<typeof spanFor> {
    return spanFor(game, this.density());
  }
}
