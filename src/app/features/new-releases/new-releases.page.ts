import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { PulseDotComponent } from '@shared/ui/atoms/pulse-dot';
import { TagComponent } from '@shared/ui/atoms/tag';
import { AnimatedNumberComponent } from '@shared/ui/atoms/animated-number';
import { PlatformBadgeComponent } from '@shared/ui/molecules/platform-badge';
import { FallbackImageComponent } from '@shared/ui/molecules/fallback-image';

import { CatalogStore } from '@core/state/catalog.store';
import { DrawerStore } from '@core/state/drawer.store';
import type { Game, GameStats } from '@domain/game.model';
import { syntheticStats, formatPlayers } from '@domain/stats';

interface ReleaseRow {
  readonly game: Game;
  readonly stats: GameStats;
  readonly day: string;
  readonly month: string;
}

interface ReleaseGroup {
  readonly month: string;
  readonly rows: readonly ReleaseRow[];
}

@Component({
  selector: 'lp-new-releases-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    PulseDotComponent,
    TagComponent,
    AnimatedNumberComponent,
    PlatformBadgeComponent,
    FallbackImageComponent,
  ],
  template: `
    <header class="lp-page-h">
      <div class="lp-page-h-tag"><lp-pulse-dot /> NEW DROPS · ULTIMI 30G</div>
      <h1 class="lp-page-t">Novità in arrivo<span class="lp-page-t-cur">_</span></h1>
      <p class="lp-page-sub">
        Gli ultimi titoli aggiunti al catalogo. Aggiornato in tempo reale dall'API FreeToGame.
      </p>
      <div class="lp-page-stats">
        <div class="lp-page-stat">
          <span class="lp-page-stat-v"><lp-animated-number [value]="totalReleases()" /></span>
          <span class="lp-page-stat-l">RELEASES</span>
        </div>
        <div class="lp-page-stat">
          <span class="lp-page-stat-v"><lp-animated-number [value]="groups().length" /></span>
          <span class="lp-page-stat-l">MESI</span>
        </div>
        <div class="lp-page-stat">
          <span class="lp-page-stat-v">100%</span>
          <span class="lp-page-stat-l">FREE</span>
        </div>
      </div>
    </header>

    <div class="lp-timeline">
      @for (g of groups(); track g.month) {
        <section class="lp-tl-grp">
          <div class="lp-tl-h">
            <span class="lp-tl-h-marker"></span>
            <span class="lp-tl-h-m">{{ g.month }}</span>
            <span class="lp-tl-h-c">{{ g.rows.length }} titoli</span>
            <span class="lp-tl-h-line"></span>
          </div>
          <div class="lp-tl-body">
            @for (row of g.rows; track row.game.id) {
              <button type="button" class="lp-tl-i" (click)="open(row.game)">
                <div class="lp-tl-i-date">
                  <span class="lp-tl-i-day">{{ row.day }}</span>
                  <span class="lp-tl-i-mo">{{ row.month }}</span>
                </div>
                <div class="lp-tl-i-img">
                  <lp-fallback-image [src]="row.game.thumbnail" alt="" />
                  @if (row.stats.isNew) {
                    <lp-tag variant="new"><span class="lp-tl-i-new">NEW</span></lp-tag>
                  }
                </div>
                <div class="lp-tl-i-info">
                  <span class="lp-tl-i-genre">{{ row.game.genre }} · {{ row.game.publisher }}</span>
                  <h3 class="lp-tl-i-t">{{ row.game.title }}</h3>
                  <p class="lp-tl-i-d">{{ row.game.short_description }}</p>
                  <div class="lp-tl-i-foot">
                    <lp-platform-badge [platform]="row.game.platform" />
                    <span class="lp-rating-num">{{ row.stats.rating }}/100</span>
                    <span class="lp-players">
                      <lp-pulse-dot />
                      {{ formatPlayers(row.stats.playersOnline) }}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  class="lp-tl-i-cta"
                  (click)="onWish($event, row.game.id)"
                  [attr.aria-label]="'Wishlist ' + row.game.title"
                  [attr.aria-pressed]="catalog.isWished(row.game.id)"
                >
                  <lp-icon
                    [name]="catalog.isWished(row.game.id) ? 'heartFill' : 'heart'"
                    [size]="14"
                  />
                </button>
              </button>
            }
          </div>
        </section>
      }
    </div>
  `,
  host: { class: 'lp-page' },
})
export class NewReleasesPageComponent {
  protected readonly catalog = inject(CatalogStore);
  readonly #drawer = inject(DrawerStore);

  protected readonly sorted = computed<readonly Game[]>(() => {
    return this.catalog
      .games()
      .slice()
      .sort(
        (a, b) =>
          new Date(b.release_date || 0).getTime() -
          new Date(a.release_date || 0).getTime(),
      )
      .slice(0, 24);
  });

  protected readonly totalReleases = computed(() => this.sorted().length);

  protected readonly groups = computed<readonly ReleaseGroup[]>(() => {
    const m = new Map<string, ReleaseRow[]>();
    for (const game of this.sorted()) {
      const date = game.release_date ? new Date(game.release_date) : null;
      const key = date
        ? date
            .toLocaleDateString('it-IT', { year: 'numeric', month: 'long' })
            .toUpperCase()
        : 'DATA SCONOSCIUTA';
      const day = date ? String(date.getDate()) : '—';
      const month = date
        ? date.toLocaleDateString('it-IT', { month: 'short' }).toUpperCase()
        : '';
      const list = m.get(key) ?? [];
      list.push({
        game,
        stats: syntheticStats(game),
        day,
        month,
      });
      m.set(key, list);
    }
    return [...m.entries()].map(([month, rows]) => ({ month, rows }));
  });

  protected open(game: Game): void {
    this.#drawer.open(game);
  }

  protected onWish(event: Event, id: number): void {
    event.stopPropagation();
    this.catalog.toggleWish(id);
  }

  protected formatPlayers = formatPlayers;
}
