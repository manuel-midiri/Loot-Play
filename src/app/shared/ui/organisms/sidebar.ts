import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { AnimatedNumberComponent } from '@shared/ui/atoms/animated-number';
import { PulseDotComponent } from '@shared/ui/atoms/pulse-dot';
import type { CatalogFilters, Game, GameSource } from '@domain/game.model';

type Entry = readonly [string, number];

@Component({
  selector: 'lp-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AnimatedNumberComponent, PulseDotComponent],
  template: `
    <div class="lp-side-stat">
      <div class="lp-side-stat-num"><lp-animated-number [value]="totalCount()" /></div>
      <div class="lp-side-stat-lbl">TITOLI · 100% FREE</div>
      <div class="lp-side-stat-bar"><i></i></div>
      <div class="lp-side-stat-src">
        <lp-pulse-dot />
        {{ source() === 'live' ? 'API · LIVE' : 'API · CACHE' }}
      </div>
    </div>

    <div class="lp-side-grp">
      <div class="lp-side-h"><span>GENERE</span><span class="lp-side-h-c">{{ genres().length }}</span></div>
      <ul class="lp-side-list">
        @for (entry of genres(); track entry[0]) {
          <li>
            <button
              type="button"
              class="lp-side-i"
              [class.on]="filters().genres.has(entry[0])"
              (click)="toggleGenre.emit(entry[0])"
            >
              <span class="lp-side-i-box"></span>
              <span class="lp-side-i-l">{{ entry[0] }}</span>
              <span class="lp-side-i-c">{{ entry[1] }}</span>
            </button>
          </li>
        }
      </ul>
    </div>

    <div class="lp-side-grp">
      <div class="lp-side-h"><span>PIATTAFORMA</span></div>
      <ul class="lp-side-list">
        @for (entry of platforms(); track entry[0]) {
          <li>
            <button
              type="button"
              class="lp-side-i"
              [class.on]="filters().platforms.has(entry[0])"
              (click)="togglePlatform.emit(entry[0])"
            >
              <span class="lp-side-i-box"></span>
              <span class="lp-side-i-l">{{ entry[0] }}</span>
              <span class="lp-side-i-c">{{ entry[1] }}</span>
            </button>
          </li>
        }
      </ul>
    </div>

    <div class="lp-side-grp">
      <div class="lp-side-h"><span>RATING MIN</span><span class="lp-side-h-c">{{ filters().minRating }}</span></div>
      <input
        type="range"
        class="lp-side-range"
        min="0"
        max="95"
        step="5"
        [value]="filters().minRating"
        (input)="onRating($event)"
        aria-label="Rating minimo"
      />
    </div>

    <button type="button" class="lp-side-clear" (click)="clear.emit()">AZZERA FILTRI</button>
  `,
  host: { class: 'lp-side' },
})
export class SidebarComponent {
  readonly allGames = input.required<readonly Game[]>();
  readonly filters = input.required<CatalogFilters>();
  readonly totalCount = input<number>(0);
  readonly source = input<GameSource | null>(null);

  readonly toggleGenre = output<string>();
  readonly togglePlatform = output<string>();
  readonly minRatingChange = output<number>();
  readonly clear = output<void>();

  protected readonly genres = computed<readonly Entry[]>(() => {
    const m = new Map<string, number>();
    for (const g of this.allGames()) {
      if (g.genre) m.set(g.genre, (m.get(g.genre) ?? 0) + 1);
    }
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  });

  protected readonly platforms = computed<readonly Entry[]>(() => {
    const m = new Map<string, number>();
    for (const g of this.allGames()) {
      const p = (g.platform ?? '').toLowerCase();
      if (p.includes('windows') || p.includes('pc')) {
        m.set('PC (Windows)', (m.get('PC (Windows)') ?? 0) + 1);
      }
      if (p.includes('browser') || p.includes('web')) {
        m.set('Web Browser', (m.get('Web Browser') ?? 0) + 1);
      }
    }
    return [...m.entries()];
  });

  protected onRating(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.minRatingChange.emit(Number(target.value));
  }
}
