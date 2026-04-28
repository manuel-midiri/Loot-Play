import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { GeoAvatarComponent } from '@shared/ui/molecules/geo-avatar';

@Component({
  selector: 'lp-user-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, GeoAvatarComponent],
  template: `
    @if (open()) {
      <div class="lp-pop-back" (click)="closed.emit()" aria-hidden="true"></div>
      <div class="lp-pop lp-pop-user" role="dialog" aria-label="Profilo utente">
        <div class="lp-pop-user-h">
          <div class="lp-pop-user-av">
            <lp-geo-avatar name="RG" seed="raptor_g" [size]="56" />
          </div>
          <div class="lp-pop-user-meta">
            <span class="lp-pop-user-n">_raptor_g</span>
            <span class="lp-pop-user-tag">raptor#4471</span>
            <span class="lp-pop-user-rank">
              <lp-icon name="crown" [size]="10" /> ELITE · LV 47
            </span>
          </div>
        </div>
        <div class="lp-pop-user-xp">
          <div class="lp-pop-user-xp-l">
            <span>2 410 XP</span>
            <span>al livello 48 · 590 XP</span>
          </div>
          <div class="lp-pop-user-xp-bar"><i style="width: 80%"></i></div>
        </div>
        <div class="lp-pop-user-stats">
          <div><b>147</b><em>giocati</em></div>
          <div><b>{{ wishlistCount() }}</b><em>wishlist</em></div>
          <div><b>9</b><em>amici</em></div>
        </div>
        <div class="lp-pop-list lp-pop-user-list">
          <button type="button" class="lp-pop-row"><lp-icon name="users" [size]="13" /> Profilo</button>
          <button type="button" class="lp-pop-row"><lp-icon name="trophy" [size]="13" /> Achievements</button>
          <button type="button" class="lp-pop-row"><lp-icon name="download" [size]="13" /> Libreria</button>
          <button type="button" class="lp-pop-row"><lp-icon name="gift" [size]="13" /> Codici riscatto</button>
        </div>
      </div>
    }
  `,
})
export class UserMenuComponent {
  readonly open = input<boolean>(false);
  readonly wishlistCount = input<number>(0);
  readonly closed = output<void>();
}
