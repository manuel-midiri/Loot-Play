import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { PulseDotComponent } from '@shared/ui/atoms/pulse-dot';
import { ChipComponent } from '@shared/ui/atoms/chip';
import { AnimatedNumberComponent } from '@shared/ui/atoms/animated-number';
import { PlatformBadgeComponent } from '@shared/ui/molecules/platform-badge';
import { FallbackImageComponent } from '@shared/ui/molecules/fallback-image';

import type { Game } from '@domain/game.model';
import { syntheticStats } from '@domain/stats';

const ROTATE_MS = 7000;

@Component({
  selector: 'lp-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    PulseDotComponent,
    ChipComponent,
    AnimatedNumberComponent,
    PlatformBadgeComponent,
    FallbackImageComponent,
  ],
  template: `
    @if (current(); as game) {
      <div class="lp-hero-bg">
        <lp-fallback-image [src]="game.thumbnail" alt="" loading="eager" />
        <div class="lp-hero-bg-grad"></div>
      </div>
      <div class="lp-hero-grid-overlay"></div>
      <div class="lp-hero-scanlines"></div>

      <div class="lp-hero-particles" aria-hidden="true">
        @for (_ of particles; track $index) {
          <span [style.--i]="$index"></span>
        }
      </div>

      <div class="lp-hero-corners">
        <span class="tl"></span><span class="tr"></span>
        <span class="bl"></span><span class="br"></span>
      </div>

      <div class="lp-hero-content">
        <div class="lp-hero-eyebrow">
          <span class="lp-hero-eye-dot"></span>
          IN EVIDENZA · {{ pad(idx() + 1) }}/{{ pad(games().length) }}
          <span class="lp-hero-eye-bar"></span>
          DROP DEL GIORNO
        </div>
        <h1 class="lp-hero-title">
          <span class="lp-hero-title-glitch" [attr.data-t]="game.title">{{ game.title }}</span>
        </h1>
        <div class="lp-hero-meta">
          <lp-chip>{{ game.genre }}</lp-chip>
          <lp-chip>{{ game.publisher }}</lp-chip>
          <lp-platform-badge [platform]="game.platform" />
          <span class="lp-hero-rating">
            <lp-icon name="star" [size]="12" /> {{ rating() }}/100
          </span>
        </div>
        <p class="lp-hero-desc">{{ game.short_description }}</p>
        <div class="lp-hero-actions">
          <button type="button" class="lp-btn lp-btn-primary" (click)="open.emit(game)">
            <lp-icon name="play" [size]="13" />
            GIOCA GRATIS
          </button>
          <button type="button" class="lp-btn lp-btn-ghost" [class.on]="wished()"
                  (click)="toggleWish.emit(game.id)"
                  [attr.aria-pressed]="wished()">
            <lp-icon [name]="wished() ? 'heartFill' : 'heart'" [size]="13" />
            {{ wished() ? 'NELLA WISHLIST' : 'AGGIUNGI' }}
          </button>
          <div class="lp-hero-stat">
            <lp-pulse-dot />
            <lp-animated-number [value]="onlineCount()" /> <em>giocatori online</em>
          </div>
        </div>
      </div>

      <div class="lp-hero-rail">
        @for (g of games(); track g.id; let i = $index) {
          <button
            type="button"
            class="lp-hero-rail-i"
            [class.on]="i === idx()"
            (click)="setIdx(i)"
            [attr.aria-label]="'Seleziona ' + g.title"
          >
            <lp-fallback-image [src]="g.thumbnail" alt="" />
            <div class="lp-hero-rail-meta">
              <span class="lp-hero-rail-num">{{ pad(i + 1) }}</span>
              <span class="lp-hero-rail-t">{{ g.title }}</span>
            </div>
            @if (i === idx()) {
              <span class="lp-hero-rail-bar"></span>
            }
          </button>
        }
      </div>
    }
  `,
  host: { class: 'lp-hero' },
})
export class HeroComponent {
  readonly games = input.required<readonly Game[]>();
  readonly wished = input<boolean>(false);

  readonly open = output<Game>();
  readonly toggleWish = output<number>();

  protected readonly idx = signal(0);
  protected readonly current = computed<Game | null>(() => {
    const list = this.games();
    if (list.length === 0) return null;
    return list[this.idx() % list.length] ?? null;
  });
  protected readonly rating = computed(() => {
    const g = this.current();
    return g ? syntheticStats(g).rating : 0;
  });
  protected readonly onlineCount = computed(() => {
    const g = this.current();
    return g ? syntheticStats(g).playersOnline : 0;
  });

  protected readonly particles = Array.from({ length: 18 });

  #timer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    const interval = setInterval(() => {
      const total = this.games().length;
      if (total < 2) return;
      this.idx.update((i) => (i + 1) % total);
    }, ROTATE_MS);
    this.#timer = interval;
    inject(DestroyRef).onDestroy(() => {
      if (this.#timer !== null) clearInterval(this.#timer);
    });
  }

  protected setIdx(i: number): void {
    this.idx.set(i);
  }

  protected pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
