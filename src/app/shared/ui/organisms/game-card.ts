import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
} from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { PulseDotComponent } from '@shared/ui/atoms/pulse-dot';
import { TagComponent } from '@shared/ui/atoms/tag';
import { PlatformBadgeComponent } from '@shared/ui/molecules/platform-badge';
import { CardMediaComponent } from './card-media';

import type { CardSpan, Game, HoverMode } from '@domain/game.model';
import { syntheticStats, formatPlayers } from '@domain/stats';

@Component({
  selector: 'lp-game-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    PulseDotComponent,
    TagComponent,
    PlatformBadgeComponent,
    CardMediaComponent,
  ],
  template: `
    <lp-card-media [game]="game()" [hovered]="hovered()" [mode]="hoverMode()" />

    <div class="lp-card-tl">
      @if (stats().trending) {
        <lp-tag variant="hot"><lp-icon name="flame" [size]="11" /> HOT</lp-tag>
      }
      @if (stats().isNew) {
        <lp-tag variant="new">NEW</lp-tag>
      }
    </div>

    <button
      type="button"
      class="lp-wish"
      [class.on]="wished()"
      (click)="onWish($event)"
      [attr.aria-label]="wished() ? 'Rimuovi dalla wishlist' : 'Aggiungi alla wishlist'"
      [attr.aria-pressed]="wished()"
    >
      <lp-icon [name]="wished() ? 'heartFill' : 'heart'" [size]="14" />
    </button>

    <div class="lp-card-info">
      <div class="lp-card-meta">
        <lp-platform-badge [platform]="game().platform" />
        <span class="lp-card-genre">{{ game().genre }}</span>
      </div>
      <h3 class="lp-card-title">{{ game().title }}</h3>
      <div class="lp-card-foot">
        <span class="lp-rating">
          <span class="lp-rating-bar"><i [style.width.%]="stats().rating"></i></span>
          <span class="lp-rating-num">{{ stats().rating }}</span>
        </span>
        <span class="lp-players">
          <lp-pulse-dot />
          {{ playersLabel() }} online
        </span>
      </div>
    </div>

    <div class="lp-card-cta">
      <span class="lp-card-cta-btn"><lp-icon name="play" [size]="11" /> Gioca ora</span>
    </div>
    <div class="lp-card-corners"></div>
  `,
  host: {
    class: 'lp-card',
    role: 'article',
    tabindex: '0',
    '[class.lp-card-normal]': "span() === 'normal'",
    '[class.lp-card-tall]': "span() === 'tall'",
    '[class.lp-card-wide]': "span() === 'wide'",
    '[class.lp-card-hero]': "span() === 'hero'",
    '[class.is-hover]': 'hovered()',
    '[attr.aria-label]': 'game().title',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '(focus)': 'hovered.set(true)',
    '(blur)': 'hovered.set(false)',
    '(click)': 'open.emit(game())',
    '(keydown.enter)': 'open.emit(game())',
    '(keydown.space)': 'onSpace($event)',
  },
})
export class GameCardComponent {
  readonly game = input.required<Game>();
  readonly span = input<CardSpan>('normal');
  readonly wished = input<boolean>(false);
  readonly hoverMode = input<HoverMode>('slider');

  readonly open = output<Game>();
  readonly toggleWish = output<number>();

  protected readonly hovered = signal(false);
  protected readonly stats = computed(() => syntheticStats(this.game()));
  protected readonly playersLabel = computed(() => formatPlayers(this.stats().playersOnline));

  protected onWish(event: Event): void {
    event.stopPropagation();
    this.toggleWish.emit(this.game().id);
  }

  protected onSpace(event: Event): void {
    event.preventDefault();
    this.open.emit(this.game());
  }
}
