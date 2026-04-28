import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { ChipComponent } from '@shared/ui/atoms/chip';
import { AnimatedNumberComponent } from '@shared/ui/atoms/animated-number';
import { CountdownComponent } from '@shared/ui/molecules/countdown';
import { FallbackImageComponent } from '@shared/ui/molecules/fallback-image';

import { CatalogStore } from '@core/state/catalog.store';
import { DrawerStore } from '@core/state/drawer.store';
import type { Game } from '@domain/game.model';
import { generateEvents, type EventType, type LiveEvent } from '@domain/event.model';

type EventFilter = 'all' | EventType;

interface FilterTab {
  readonly key: EventFilter;
  readonly label: string;
}

const FILTERS: readonly FilterTab[] = [
  { key: 'all', label: 'Tutti' },
  { key: 'GIVEAWAY', label: 'Giveaway' },
  { key: 'WEEKEND', label: 'Free Weekend' },
  { key: 'TOURNAMENT', label: 'Tornei' },
  { key: 'SEASON', label: 'Stagioni' },
];

@Component({
  selector: 'lp-events-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    ChipComponent,
    AnimatedNumberComponent,
    CountdownComponent,
    FallbackImageComponent,
  ],
  template: `
    <header class="lp-page-h">
      <div class="lp-page-h-tag">
        <lp-icon name="calendar" [size]="11" /> LIVE OPS · {{ events().length }} ATTIVI
      </div>
      <h1 class="lp-page-t">Eventi <span class="lp-page-t-acc">in corso</span></h1>
      <p class="lp-page-sub">Drops, weekend gratuiti, tornei e bundle a tempo. Non perderli.</p>
      <div class="lp-tabs" role="tablist">
        @for (f of filters; track f.key) {
          <button
            type="button"
            class="lp-tab"
            [class.on]="filter() === f.key"
            (click)="filter.set(f.key)"
            role="tab"
            [attr.aria-selected]="filter() === f.key"
          >
            {{ f.label }}
          </button>
        }
      </div>
    </header>

    <div class="lp-events">
      @for (evt of filtered(); track evt.id) {
        <article
          class="lp-evt"
          [class.lp-evt-acc]="evt.color === 'acc'"
          [class.lp-evt-warn]="evt.color === 'warn'"
          [class.lp-evt-info]="evt.color === 'info'"
          [class.lp-evt-hot]="evt.color === 'hot'"
          (click)="open(evt.game)"
          (keydown.enter)="open(evt.game)"
          tabindex="0"
          role="button"
          [attr.aria-label]="evt.label + ' ' + evt.game.title"
        >
          <div class="lp-evt-img">
            <lp-fallback-image [src]="evt.game.thumbnail" alt="" />
            <div class="lp-evt-img-grad"></div>
            <span
              class="lp-evt-type"
              [class.lp-evt-type-acc]="evt.color === 'acc'"
              [class.lp-evt-type-warn]="evt.color === 'warn'"
              [class.lp-evt-type-info]="evt.color === 'info'"
              [class.lp-evt-type-hot]="evt.color === 'hot'"
            >{{ evt.label }}</span>
            <div class="lp-evt-corners">
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
          <div class="lp-evt-body">
            <div class="lp-evt-meta">
              <lp-chip>{{ evt.game.genre }}</lp-chip>
              <lp-chip>{{ evt.game.publisher }}</lp-chip>
            </div>
            <h3 class="lp-evt-t">{{ evt.game.title }}</h3>
            <div class="lp-evt-reward">
              <lp-icon name="gift" [size]="13" />
              <span>{{ evt.reward }}</span>
            </div>
            <div class="lp-evt-cd-wrap">
              <span class="lp-evt-cd-l">TERMINA TRA</span>
              <lp-countdown [to]="evt.endsAt" />
            </div>
            <div class="lp-evt-foot">
              <span class="lp-evt-part">
                <lp-icon name="users" [size]="11" />
                <lp-animated-number [value]="evt.participants" /> partecipanti
              </span>
              <span class="lp-evt-cta">
                PARTECIPA <lp-icon name="arrow" [size]="12" />
              </span>
            </div>
          </div>
        </article>
      }
    </div>
  `,
  host: { class: 'lp-page' },
})
export class EventsPageComponent {
  protected readonly catalog = inject(CatalogStore);
  readonly #drawer = inject(DrawerStore);

  protected readonly filters = FILTERS;
  protected readonly filter = signal<EventFilter>('all');

  protected readonly events = computed<readonly LiveEvent[]>(() =>
    generateEvents(this.catalog.games()),
  );

  protected readonly filtered = computed<readonly LiveEvent[]>(() => {
    const f = this.filter();
    return f === 'all' ? this.events() : this.events().filter((e) => e.type === f);
  });

  protected open(game: Game): void {
    this.#drawer.open(game);
  }
}
