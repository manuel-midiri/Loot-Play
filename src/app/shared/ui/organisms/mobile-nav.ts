import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { IconComponent } from '@shared/ui/atoms/icon';
import { MobileNavStore } from '@core/state/mobile-nav.store';
import { UIStore } from '@core/state/ui.store';

interface NavItem {
  readonly key: string;
  readonly label: string;
  readonly path: string;
  readonly dot?: boolean;
}

const NAV_ITEMS: readonly NavItem[] = [
  { key: 'catalog', label: 'CATALOGO', path: '/catalog' },
  { key: 'new', label: 'NOVITÀ', path: '/novita' },
  { key: 'ranks', label: 'CLASSIFICHE', path: '/classifiche' },
  { key: 'events', label: 'EVENTI', path: '/eventi', dot: true },
];

@Component({
  selector: 'lp-mobile-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  template: `
    @if (store.open()) {
      <div
        id="lp-mobile-nav"
        class="lp-hd-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu di navigazione"
      >
        <div class="lp-hd-mobile-search">
          <lp-icon name="search" [size]="14" />
          <input
            type="search"
            [value]="ui.query()"
            (input)="onQuery($event)"
            placeholder="Cerca giochi, publisher, generi…"
            aria-label="Cerca"
          />
        </div>
        @for (item of navItems; track item.key) {
          <a
            [routerLink]="item.path"
            routerLinkActive="on"
            (click)="store.close()"
          >
            {{ item.label }}
            @if (item.dot) {
              <span class="lp-nav-dot" aria-hidden="true"></span>
            }
          </a>
        }
        <div class="lp-hd-mobile-foot">
          <span>LOOT &amp; PLAY · v0.42</span>
          <span>BUILD 2604 · API LIVE</span>
        </div>
      </div>
    }
  `,
})
export class MobileNavComponent {
  protected readonly store = inject(MobileNavStore);
  protected readonly ui = inject(UIStore);
  protected readonly navItems = NAV_ITEMS;

  constructor() {
    if (typeof window !== 'undefined') {
      const onResize = () => {
        if (window.innerWidth > 1100) this.store.close();
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') this.store.close();
      };
      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('keydown', onKey);
      const destroy = inject(DestroyRef);
      destroy.onDestroy(() => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('keydown', onKey);
      });
    }

    effect(() => {
      if (typeof document === 'undefined') return;
      document.body.style.overflow = this.store.open() ? 'hidden' : '';
    });
  }

  protected onQuery(event: Event): void {
    this.ui.setQuery((event.target as HTMLInputElement).value);
  }
}
