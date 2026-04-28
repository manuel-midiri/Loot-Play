import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { PulseDotComponent } from '@shared/ui/atoms/pulse-dot';
import { FallbackImageComponent } from '@shared/ui/molecules/fallback-image';
import type { Game } from '@domain/game.model';
import { syntheticStats, formatPlayers } from '@domain/stats';

interface TrendItem {
  readonly game: Game;
  readonly online: string;
  readonly index: number;
}

@Component({
  selector: 'lp-trending-row',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, PulseDotComponent, FallbackImageComponent],
  template: `
    <div class="lp-section-h">
      <div class="lp-section-h-l">
        <lp-icon name="bolt" [size]="14" />
        <span class="lp-section-h-t">IN TENDENZA</span>
        <span class="lp-section-h-sub">// HOT_LOOT</span>
      </div>
      <div class="lp-section-h-r">
        <span class="lp-section-h-line"></span>
        <span class="lp-section-h-c">{{ countLabel() }}</span>
      </div>
    </div>
    <div class="lp-trend-rail">
      @for (it of items(); track it.game.id) {
        <button class="lp-trend-i" type="button" (click)="open.emit(it.game)">
          <span class="lp-trend-rank">{{ rank(it.index) }}</span>
          <lp-fallback-image [src]="it.game.thumbnail" alt="" />
          <div class="lp-trend-info">
            <span class="lp-trend-genre">{{ it.game.genre }}</span>
            <span class="lp-trend-t">{{ it.game.title }}</span>
            <span class="lp-trend-foot"><lp-pulse-dot /> {{ it.online }}</span>
          </div>
          <span class="lp-trend-arrow"><lp-icon name="arrow" [size]="13" /></span>
        </button>
      }
    </div>
  `,
  host: { class: 'lp-trend' },
})
export class TrendingRowComponent {
  readonly games = input.required<readonly Game[]>();
  readonly open = output<Game>();

  protected readonly items = computed<readonly TrendItem[]>(() =>
    this.games().map((g, index) => ({
      game: g,
      online: formatPlayers(syntheticStats(g).playersOnline),
      index,
    })),
  );

  protected readonly countLabel = computed(() =>
    String(this.games().length).padStart(2, '0'),
  );

  protected rank(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
