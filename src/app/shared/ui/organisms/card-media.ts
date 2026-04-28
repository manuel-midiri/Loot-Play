import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

import { FallbackImageComponent } from '@shared/ui/molecules/fallback-image';
import type { Game, HoverMode } from '@domain/game.model';

const HOVER_DELAY_MS = 380;
const ROTATE_MS = 1400;

@Component({
  selector: 'lp-card-media',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FallbackImageComponent],
  template: `
    <div class="lp-media-fallback" aria-hidden="true">
      <span class="lp-media-fallback-mark"></span>
      <span class="lp-media-fallback-t">{{ game().title }}</span>
    </div>

    <lp-fallback-image
      [src]="game().thumbnail"
      imgClass="lp-media-cover"
      alt=""
    />

    @if (armed() && screenshots().length > 0) {
      <div class="lp-media-shots" [class.kb]="mode() === 'kenburns'">
        @for (s of screenshots(); track s; let i = $index) {
          <lp-fallback-image
            [src]="s"
            [imgClass]="'lp-media-shot ' + (i === idx() ? 'on' : '')"
            alt=""
          />
        }
      </div>
    }
    <div class="lp-media-grad"></div>
    <div class="lp-media-shine"></div>
    @if (armed() && screenshots().length > 1 && mode() !== 'static') {
      <div class="lp-media-dots">
        @for (s of screenshots(); track s; let i = $index) {
          <span [class.on]="i === idx()"></span>
        }
      </div>
    }
  `,
  host: { class: 'lp-media' },
})
export class CardMediaComponent {
  readonly game = input.required<Game>();
  readonly hovered = input.required<boolean>();
  readonly mode = input<HoverMode>('slider');

  protected readonly screenshots = computed<readonly string[]>(() => {
    const ss = (this.game().screenshots ?? []).map((s) => s.image).filter(Boolean);
    return [...new Set(ss)].slice(0, 5);
  });

  protected readonly armed = signal(false);
  protected readonly idx = signal(0);

  #armTimer: ReturnType<typeof setTimeout> | null = null;
  #rotateTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    const destroy = inject(DestroyRef);

    effect(() => {
      const isHovered = this.hovered();
      const screenshotCount = this.screenshots().length;
      this.#clearArm();
      if (!isHovered) {
        this.armed.set(false);
        this.idx.set(0);
        return;
      }
      if (screenshotCount === 0) return;
      this.#armTimer = setTimeout(() => this.armed.set(true), HOVER_DELAY_MS);
    });

    effect(() => {
      const isArmed = this.armed();
      const count = this.screenshots().length;
      const m = this.mode();
      this.#clearRotate();
      if (!isArmed || count < 2 || m === 'static') return;
      this.#rotateTimer = setInterval(() => {
        this.idx.update((i) => (i + 1) % count);
      }, ROTATE_MS);
    });

    destroy.onDestroy(() => {
      this.#clearArm();
      this.#clearRotate();
    });
  }

  #clearArm(): void {
    if (this.#armTimer !== null) {
      clearTimeout(this.#armTimer);
      this.#armTimer = null;
    }
  }

  #clearRotate(): void {
    if (this.#rotateTimer !== null) {
      clearInterval(this.#rotateTimer);
      this.#rotateTimer = null;
    }
  }
}
