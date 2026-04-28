import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { FallbackImageComponent } from '@shared/ui/molecules/fallback-image';

import { CatalogStore } from '@core/state/catalog.store';
import { DrawerStore } from '@core/state/drawer.store';
import type { Game, GameStats } from '@domain/game.model';
import { syntheticStats, formatPlayers, trendDelta } from '@domain/stats';
import type { IconName } from '@shared/ui/atoms/icon.icons';

type RankTab = 'online' | 'rating' | 'new';

interface RankRow {
  readonly game: Game;
  readonly stats: GameStats;
}

interface Tab {
  readonly key: RankTab;
  readonly label: string;
  readonly icon: IconName;
}

const TABS: readonly Tab[] = [
  { key: 'online', label: 'Più giocati', icon: 'users' },
  { key: 'rating', label: 'Top rated', icon: 'star' },
  { key: 'new', label: 'New entries', icon: 'sparkles' },
];

const PODIUM_ORDER = [1, 0, 2] as const;
const MEDALS = ['gold', 'silver', 'bronze'] as const;

@Component({
  selector: 'lp-rankings-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, FallbackImageComponent],
  template: `
    <header class="lp-page-h">
      <div class="lp-page-h-tag"><lp-icon name="trophy" [size]="11" /> LEADERBOARD</div>
      <h1 class="lp-page-t">Classifiche</h1>
      <p class="lp-page-sub">
        I giochi più giocati, valutati e nuovi del catalogo. Calcolato sui dati FreeToGame.
      </p>
      <div class="lp-tabs" role="tablist">
        @for (t of tabs; track t.key) {
          <button
            type="button"
            class="lp-tab"
            [class.on]="tab() === t.key"
            (click)="tab.set(t.key)"
            role="tab"
            [attr.aria-selected]="tab() === t.key"
          >
            <lp-icon [name]="t.icon" [size]="12" />
            {{ t.label }}
          </button>
        }
      </div>
    </header>

    <div class="lp-podium">
      @for (pos of podiumOrder; track pos) {
        @if (top3()[pos]; as item) {
          <button
            type="button"
            [class]="podiumClass(pos)"
            (click)="open(item.game)"
            [attr.aria-label]="'Posizione ' + (pos + 1) + ' ' + item.game.title"
          >
            <span class="lp-podium-rank">#{{ pos + 1 }}</span>
            <span class="lp-podium-img">
              <lp-fallback-image [src]="item.game.thumbnail" alt="" />
              <span class="lp-podium-ring"></span>
            </span>
            <span class="lp-podium-t">{{ item.game.title }}</span>
            <span class="lp-podium-genre">{{ item.game.genre }}</span>
            <span class="lp-podium-v">
              {{ podiumValue(item) }}
              <em>{{ tab() === 'rating' ? 'rating' : 'online' }}</em>
            </span>
            <span class="lp-podium-bar" [style.height.px]="60 + (3 - pos) * 30"></span>
          </button>
        } @else {
          <div class="lp-podium-i lp-podium-empty"></div>
        }
      }
    </div>

    <div class="lp-rank-list">
      <div class="lp-rank-list-h">
        <span>#</span>
        <span>TITOLO</span>
        <span>GENERE</span>
        <span>{{ tab() === 'rating' ? 'RATING' : 'GIOCATORI' }}</span>
        <span>TREND</span>
      </div>
      @for (item of rest(); track item.game.id; let i = $index) {
        <button type="button" class="lp-rank-r" (click)="open(item.game)">
          <span class="lp-rank-r-n">{{ rowNumber(i) }}</span>
          <span class="lp-rank-r-game">
            <lp-fallback-image [src]="item.game.thumbnail" alt="" />
            <span class="lp-rank-r-t">{{ item.game.title }}</span>
          </span>
          <span class="lp-rank-r-genre">{{ item.game.genre }}</span>
          <span class="lp-rank-r-bar">
            <span class="lp-rank-r-bar-fill" [style.width.%]="pct(item)"></span>
            <span class="lp-rank-r-bar-v">{{ rowValue(item) }}</span>
          </span>
          <span class="lp-rank-r-trend" [class.up]="isUp(item)" [class.down]="!isUp(item)">
            {{ isUp(item) ? '▲' : '▼' }} {{ trendAbs(item) }}%
          </span>
        </button>
      }
    </div>
  `,
  host: { class: 'lp-page' },
})
export class RankingsPageComponent {
  protected readonly catalog = inject(CatalogStore);
  readonly #drawer = inject(DrawerStore);

  protected readonly tabs = TABS;
  protected readonly podiumOrder = PODIUM_ORDER;
  protected readonly tab = signal<RankTab>('online');

  protected readonly ranked = computed<readonly RankRow[]>(() => {
    const t = this.tab();
    const withStats: RankRow[] = this.catalog
      .games()
      .map((g) => ({ game: g, stats: syntheticStats(g) }));
    if (t === 'online') return withStats.sort((a, b) => b.stats.playersOnline - a.stats.playersOnline).slice(0, 30);
    if (t === 'rating') return withStats.sort((a, b) => b.stats.rating - a.stats.rating).slice(0, 30);
    return withStats
      .filter((x) => x.stats.isNew)
      .sort(
        (a, b) =>
          new Date(b.game.release_date || 0).getTime() -
          new Date(a.game.release_date || 0).getTime(),
      )
      .slice(0, 30);
  });

  protected readonly top3 = computed<readonly RankRow[]>(() => this.ranked().slice(0, 3));
  protected readonly rest = computed<readonly RankRow[]>(() => this.ranked().slice(3));

  protected readonly maxValue = computed(() => {
    const first = this.ranked()[0];
    if (!first) return 1;
    return this.tab() === 'rating' ? 100 : first.stats.playersOnline;
  });

  protected open(game: Game): void {
    this.#drawer.open(game);
  }

  protected podiumClass(pos: number): string {
    const medal = MEDALS[pos];
    return `lp-podium-i lp-podium-${pos + 1} lp-podium-${medal}`;
  }

  protected podiumValue(item: RankRow): string {
    return this.tab() === 'rating'
      ? `${item.stats.rating}/100`
      : formatPlayers(item.stats.playersOnline);
  }

  protected rowValue(item: RankRow): string {
    return this.tab() === 'rating'
      ? `${item.stats.rating}/100`
      : formatPlayers(item.stats.playersOnline);
  }

  protected pct(item: RankRow): number {
    const v = this.tab() === 'rating' ? item.stats.rating : item.stats.playersOnline;
    return (v / this.maxValue()) * 100;
  }

  protected isUp(item: RankRow): boolean {
    return trendDelta(item.stats) >= 0;
  }

  protected trendAbs(item: RankRow): string {
    return Math.abs(trendDelta(item.stats)).toFixed(1);
  }

  protected rowNumber(i: number): string {
    return String(i + 4).padStart(2, '0');
  }
}
