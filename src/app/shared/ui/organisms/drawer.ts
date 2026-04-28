import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { ChipComponent } from '@shared/ui/atoms/chip';
import { TagComponent } from '@shared/ui/atoms/tag';
import { PulseDotComponent } from '@shared/ui/atoms/pulse-dot';
import { PlatformBadgeComponent } from '@shared/ui/molecules/platform-badge';
import { FallbackImageComponent } from '@shared/ui/molecules/fallback-image';

import { FreeToGameApi } from '@core/api/free-to-game.api';
import type { Game } from '@domain/game.model';
import { syntheticStats, formatPlayers } from '@domain/stats';

@Component({
  selector: 'lp-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    ChipComponent,
    TagComponent,
    PulseDotComponent,
    PlatformBadgeComponent,
    FallbackImageComponent,
  ],
  template: `
    <div class="lp-drawer-back" (click)="close.emit()" aria-hidden="true"></div>
    <aside class="lp-drawer" role="dialog" aria-modal="true" [attr.aria-label]="data().title"
           (click)="$event.stopPropagation()">
      <div class="lp-drawer-hero">
        <lp-fallback-image
          [src]="heroImage()"
          [alt]="data().title"
          loading="eager"
        />
        <div class="lp-drawer-hero-grad"></div>
        <button type="button" class="lp-drawer-close" (click)="close.emit()" aria-label="Chiudi">
          <lp-icon name="close" [size]="14" />
        </button>
        <div class="lp-drawer-hero-meta">
          <lp-chip>{{ data().genre }}</lp-chip>
          <lp-platform-badge [platform]="data().platform" />
          @if (stats().isNew) {
            <lp-tag variant="new">NEW</lp-tag>
          }
        </div>
        <h2 class="lp-drawer-title">{{ data().title }}</h2>
      </div>

      @if (screenshots().length > 1) {
        <div class="lp-drawer-shots">
          @for (s of screenshots(); track s; let i = $index) {
            <button
              type="button"
              class="lp-drawer-shot"
              [class.on]="i === shotIdx()"
              (click)="shotIdx.set(i)"
              [attr.aria-label]="'Screenshot ' + (i + 1)"
            >
              <lp-fallback-image [src]="s" alt="" />
            </button>
          }
        </div>
      }

      <div class="lp-drawer-actions">
        <button type="button" class="lp-btn lp-btn-primary lp-btn-lg">
          <lp-icon name="download" [size]="14" /> SCARICA · GRATIS
        </button>
        <button type="button" class="lp-btn lp-btn-ghost" [class.on]="wished()"
                (click)="toggleWish.emit(data().id)"
                [attr.aria-pressed]="wished()"
                aria-label="Wishlist">
          <lp-icon [name]="wished() ? 'heartFill' : 'heart'" [size]="13" />
        </button>
      </div>

      <div class="lp-drawer-statgrid">
        <div class="lp-drawer-stat">
          <span class="lp-drawer-stat-l">RATING</span>
          <span class="lp-drawer-stat-v">{{ stats().rating }}<em>/100</em></span>
          <span class="lp-rating-bar"><i [style.width.%]="stats().rating"></i></span>
        </div>
        <div class="lp-drawer-stat">
          <span class="lp-drawer-stat-l">ONLINE</span>
          <span class="lp-drawer-stat-v">{{ players() }}</span>
          <span class="lp-drawer-stat-sub"><lp-pulse-dot /> live</span>
        </div>
        <div class="lp-drawer-stat">
          <span class="lp-drawer-stat-l">USCITA</span>
          <span class="lp-drawer-stat-v lp-drawer-stat-v-sm">{{ releaseFmt() }}</span>
        </div>
        <div class="lp-drawer-stat">
          <span class="lp-drawer-stat-l">DOWNLOADS</span>
          <span class="lp-drawer-stat-v lp-drawer-stat-v-sm">{{ downloads() }}</span>
        </div>
      </div>

      <div class="lp-drawer-section">
        <h4>DESCRIZIONE</h4>
        <p>{{ data().description ?? data().short_description }}</p>
      </div>

      @if (data().minimum_system_requirements; as sysreq) {
        <div class="lp-drawer-section">
          <h4>REQUISITI MINIMI</h4>
          <dl class="lp-drawer-dl">
            @if (sysreq.os) { <dt>OS</dt><dd>{{ sysreq.os }}</dd> }
            @if (sysreq.processor) { <dt>CPU</dt><dd>{{ sysreq.processor }}</dd> }
            @if (sysreq.memory) { <dt>RAM</dt><dd>{{ sysreq.memory }}</dd> }
            @if (sysreq.graphics) { <dt>GPU</dt><dd>{{ sysreq.graphics }}</dd> }
            @if (sysreq.storage) { <dt>Storage</dt><dd>{{ sysreq.storage }}</dd> }
          </dl>
        </div>
      }

      <div class="lp-drawer-section">
        <h4>DETTAGLI</h4>
        <dl class="lp-drawer-dl">
          <dt>Sviluppatore</dt><dd>{{ data().developer || '—' }}</dd>
          <dt>Publisher</dt><dd>{{ data().publisher || '—' }}</dd>
          <dt>Genere</dt><dd>{{ data().genre }}</dd>
          <dt>Piattaforma</dt><dd>{{ data().platform }}</dd>
        </dl>
      </div>
    </aside>
  `,
  host: {
    class: 'lp-drawer-wrap',
    '(click)': 'close.emit()',
    '(keydown.escape)': 'close.emit()',
  },
})
export class DrawerComponent {
  readonly game = input.required<Game>();
  readonly wished = input<boolean>(false);

  readonly close = output<void>();
  readonly toggleWish = output<number>();

  readonly #api = inject(FreeToGameApi);
  protected readonly detail = signal<Game | null>(null);
  protected readonly shotIdx = signal(0);

  protected readonly data = computed<Game>(() => this.detail() ?? this.game());
  protected readonly stats = computed(() => syntheticStats(this.data()));
  protected readonly screenshots = computed<readonly string[]>(() =>
    (this.data().screenshots ?? []).map((s) => s.image).filter(Boolean),
  );
  protected readonly heroImage = computed(() => {
    const list = this.screenshots();
    const i = this.shotIdx();
    return list[i] ?? this.data().thumbnail;
  });
  protected readonly players = computed(() => formatPlayers(this.stats().playersOnline));
  protected readonly downloads = computed(() => formatPlayers(this.stats().downloads));
  protected readonly releaseFmt = computed(() => {
    const d = this.data().release_date;
    if (!d) return '—';
    const date = new Date(d);
    return date.toLocaleDateString('it-IT', { year: 'numeric', month: 'short', day: 'numeric' });
  });

  constructor() {
    const destroy = inject(DestroyRef);
    let alive = true;
    effect(() => {
      const g = this.game();
      this.shotIdx.set(0);
      this.detail.set(null);
      const id = g.id;
      this.#api.fetchGameDetail(id).then((d) => {
        if (alive && d) this.detail.set(d);
      });
    });
    destroy.onDestroy(() => {
      alive = false;
    });
  }
}
