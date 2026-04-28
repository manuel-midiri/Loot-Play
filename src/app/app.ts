import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { HeaderComponent } from '@shared/ui/organisms/header';
import { DrawerComponent } from '@shared/ui/organisms/drawer';
import { MobileNavComponent } from '@shared/ui/organisms/mobile-nav';
import { CatalogStore } from '@core/state/catalog.store';
import { DrawerStore } from '@core/state/drawer.store';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, DrawerComponent, MobileNavComponent],
  template: `
    <div class="lp-app">
      <lp-header />
      <lp-mobile-nav />

      @if (catalog.loading()) {
        <div class="lp-loading-screen" role="status" aria-live="polite">
          <div class="lp-loading-inner">
            <div class="lp-loading-logo">
              <span class="lp-loading-glyph"></span>
              <span class="lp-loading-glyph"></span>
              <span class="lp-loading-glyph"></span>
            </div>
            <div class="lp-loading-label">CARICAMENTO CATALOGO</div>
            <div class="lp-loading-sub">freetogame.com · sync in corso</div>
            <div class="lp-loading-bar"></div>
          </div>
        </div>
      } @else {
        <router-outlet />
      }

      @if (drawer.openGame(); as game) {
        <lp-drawer
          [game]="game"
          [wished]="catalog.isWished(game.id)"
          (close)="drawer.close()"
          (toggleWish)="catalog.toggleWish($event)"
        />
      }
    </div>
  `,
  styles: [':host { display: block; }'],
})
export class App implements OnInit {
  protected readonly catalog = inject(CatalogStore);
  protected readonly drawer = inject(DrawerStore);

  ngOnInit(): void {
    this.catalog.load();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.drawer.close();
    });
  }
}
