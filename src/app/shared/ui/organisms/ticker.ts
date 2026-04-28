import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { PulseDotComponent } from '@shared/ui/atoms/pulse-dot';
import type { Game, GameStats } from '@domain/game.model';
import { syntheticStats, formatPlayers, trendDelta } from '@domain/stats';

interface TickerItem {
  readonly key: string;
  readonly title: string;
  readonly value: string;
  readonly delta: string;
}

@Component({
  selector: 'lp-ticker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PulseDotComponent],
  template: `
    @if (loop().length > 0) {
      <div class="lp-ticker-tag">
        <lp-pulse-dot /> LIVE
      </div>
      <div class="lp-ticker-track">
        @for (item of loop(); track item.key) {
          <span class="lp-ticker-i">
            <span class="lp-ticker-t">{{ item.title }}</span>
            <span class="lp-ticker-v">{{ item.value }}</span>
            <span class="lp-ticker-d">▲ {{ item.delta }}%</span>
            <span class="lp-ticker-sep">◇</span>
          </span>
        }
      </div>
    }
  `,
  host: { class: 'lp-ticker' },
})
export class TickerComponent {
  readonly games = input.required<readonly Game[]>();

  protected readonly loop = computed<readonly TickerItem[]>(() => {
    const items = this.games().slice(0, 10);
    if (items.length === 0) return [];
    const mapped: TickerItem[] = items.map((g, i) => {
      const stats: GameStats = syntheticStats(g);
      return {
        key: 'a-' + g.id + '-' + i,
        title: g.title.toUpperCase(),
        value: formatPlayers(stats.playersOnline),
        delta: trendDelta(stats).toFixed(1),
      };
    });
    return [...mapped, ...mapped.map((it, i) => ({ ...it, key: 'b-' + i }))];
  });
}
