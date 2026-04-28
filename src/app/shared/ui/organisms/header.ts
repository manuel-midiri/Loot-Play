import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';

import { IconComponent } from '@shared/ui/atoms/icon';
import { GeoAvatarComponent } from '@shared/ui/molecules/geo-avatar';
import { NotificationsMenuComponent } from './notifications-menu';
import { UserMenuComponent } from './user-menu';

import { CatalogStore } from '@core/state/catalog.store';
import { UIStore } from '@core/state/ui.store';
import { MobileNavStore } from '@core/state/mobile-nav.store';
import type { SortMode } from '@domain/game.model';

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
  selector: 'lp-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    RouterLinkActive,
    IconComponent,
    GeoAvatarComponent,
    NotificationsMenuComponent,
    UserMenuComponent,
  ],
  template: `
    <div class="lp-hd-l">
      <button
        type="button"
        class="lp-hd-burger"
        [class.is-open]="mobileNav.open()"
        (click)="mobileNav.toggle()"
        [attr.aria-label]="mobileNav.open() ? 'Chiudi menu' : 'Apri menu'"
        [attr.aria-expanded]="mobileNav.open()"
        aria-controls="lp-mobile-nav"
      >
        <span></span><span></span><span></span>
      </button>
      <a class="lp-logo" routerLink="/catalog" aria-label="Loot and Play home">
        <span class="lp-logo-mark">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 8 L12 3 L21 8 L21 16 L12 21 L3 16 Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M8 11 L12 9 L16 11 L16 14 L12 16 L8 14 Z" fill="currentColor"/>
          </svg>
        </span>
        <span class="lp-logo-t">
          <span class="lp-logo-t1">LOOT</span>
          <span class="lp-logo-amp">&amp;</span>
          <span class="lp-logo-t2">PLAY</span>
        </span>
        <span class="lp-logo-build">v0.42 · BUILD 2604</span>
      </a>
      <nav class="lp-nav" aria-label="Sezioni principali">
        @for (item of navItems; track item.key) {
          <a [routerLink]="item.path" routerLinkActive="on">
            {{ item.label }}
            @if (item.dot) {
              <span class="lp-nav-dot" aria-hidden="true"></span>
            }
          </a>
        }
      </nav>
    </div>

    @if (isCatalog()) {
      <div class="lp-hd-search">
        <lp-icon name="search" [size]="14" />
        <input
          type="search"
          [value]="ui.query()"
          (input)="onQuery($event)"
          placeholder="Cerca per titolo, publisher, genere…"
          aria-label="Cerca"
        />
        <span class="lp-hd-search-k">⌘K</span>
      </div>
    } @else {
      <div></div>
    }

    <div class="lp-hd-r">
      @if (isCatalog()) {
        <div class="lp-hd-sort">
          <lp-icon name="sort" [size]="12" />
          <select [value]="ui.sort()" (change)="onSort($event)" aria-label="Ordina">
            <option value="popular">Popolari</option>
            <option value="new">Più recenti</option>
            <option value="alpha">A → Z</option>
            <option value="rating">Rating</option>
          </select>
        </div>
        <div class="lp-hd-layout">
          <button type="button" [class.on]="ui.layout() === 'masonry'"
                  (click)="ui.setLayout('masonry')" aria-label="Vista griglia">
            <lp-icon name="grid" [size]="13" />
          </button>
          <button type="button" [class.on]="ui.layout() === 'list'"
                  (click)="ui.setLayout('list')" aria-label="Vista lista">
            <lp-icon name="list" [size]="13" />
          </button>
        </div>
      }

      <div class="lp-hd-pop-wrap">
        <button type="button" class="lp-hd-bell" [class.on]="notifOpen()"
                (click)="toggleNotif()" aria-label="Notifiche">
          <lp-icon name="bell" [size]="14" />
          <span class="lp-hd-bell-d" aria-hidden="true"></span>
        </button>
        <lp-notifications-menu
          [games]="catalog.games()"
          [open]="notifOpen()"
          (closed)="notifOpen.set(false)"
        />
      </div>

      <button type="button" class="lp-hd-wish" aria-label="Wishlist">
        <lp-icon name="heart" [size]="14" />
        <span>{{ catalog.wishlistCount() }}</span>
      </button>

      <div class="lp-hd-pop-wrap">
        <button type="button" class="lp-hd-user" [class.on]="userOpen()"
                (click)="toggleUser()" aria-label="Apri profilo">
          <div class="lp-hd-avatar">
            <lp-geo-avatar name="RG" seed="raptor_g" [size]="34" />
            <span class="lp-hd-avatar-status" aria-hidden="true"></span>
          </div>
          <div class="lp-hd-user-info">
            <span class="lp-hd-user-n">_raptor_g</span>
            <span class="lp-hd-user-lvl">
              <lp-icon name="crown" [size]="9" /> LV 47 · ELITE
            </span>
          </div>
          <lp-icon name="arrow" [size]="11" />
        </button>
        <lp-user-menu
          [open]="userOpen()"
          [wishlistCount]="catalog.wishlistCount()"
          (closed)="userOpen.set(false)"
        />
      </div>
    </div>

  `,
  host: { class: 'lp-hd' },
})
export class HeaderComponent implements AfterViewInit {
  protected readonly ui = inject(UIStore);
  protected readonly catalog = inject(CatalogStore);
  protected readonly mobileNav = inject(MobileNavStore);

  protected readonly navItems = NAV_ITEMS;
  protected readonly notifOpen = signal(false);
  protected readonly userOpen = signal(false);

  readonly #router = inject(Router);
  readonly #host = inject(ElementRef<HTMLElement>);
  readonly #destroy = inject(DestroyRef);
  readonly #currentUrl = signal(this.#router.url);
  protected readonly isCatalog = computed(() => {
    const url = this.#currentUrl();
    return url === '/' || url.startsWith('/catalog');
  });

  constructor() {
    this.#router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => this.#currentUrl.set(e.urlAfterRedirects));

  }

  ngAfterViewInit(): void {
    if (typeof ResizeObserver === 'undefined') return;
    const el = this.#host.nativeElement;
    const ro = new ResizeObserver(() => {
      const h = el.getBoundingClientRect().height;
      const px = `${Math.round(h)}px`;
      el.style.setProperty('--lp-hd-h', px);
      document.documentElement.style.setProperty('--lp-hd-h', px);
    });
    ro.observe(el);
    this.#destroy.onDestroy(() => ro.disconnect());
  }

  protected toggleNotif(): void {
    this.notifOpen.update((v) => !v);
    this.userOpen.set(false);
  }
  protected toggleUser(): void {
    this.userOpen.update((v) => !v);
    this.notifOpen.set(false);
  }
  protected onQuery(event: Event): void {
    this.ui.setQuery((event.target as HTMLInputElement).value);
  }
  protected onSort(event: Event): void {
    this.ui.setSort((event.target as HTMLSelectElement).value as SortMode);
  }
}
