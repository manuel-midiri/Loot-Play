import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import { FallbackImageComponent } from '@shared/ui/molecules/fallback-image';
import type { Game } from '@domain/game.model';
import { generateNotifications } from '@domain/notification.model';

@Component({
  selector: 'lp-notifications-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, FallbackImageComponent],
  template: `
    @if (open()) {
      <div class="lp-pop-back" (click)="closed.emit()" aria-hidden="true"></div>
      <div class="lp-pop lp-pop-notif" role="dialog" aria-label="Notifiche">
        <div class="lp-pop-h">
          <span class="lp-pop-h-t">NOTIFICHE</span>
          <span class="lp-pop-h-c">{{ unreadCount() }} nuove</span>
          <button type="button" class="lp-pop-h-clear">Segna lette</button>
        </div>
        <div class="lp-pop-list">
          @for (n of items(); track n.id) {
            <button
              type="button"
              class="lp-notif"
              [class.unread]="n.unread"
              [class.lp-notif-acc]="n.color === 'acc'"
              [class.lp-notif-warn]="n.color === 'warn'"
              [class.lp-notif-info]="n.color === 'info'"
              [class.lp-notif-hot]="n.color === 'hot'"
            >
              <span
                class="lp-notif-i"
                [class.lp-notif-i-acc]="n.color === 'acc'"
                [class.lp-notif-i-warn]="n.color === 'warn'"
                [class.lp-notif-i-info]="n.color === 'info'"
                [class.lp-notif-i-hot]="n.color === 'hot'"
              >
                <lp-icon [name]="n.i" [size]="13" />
              </span>
              <div class="lp-notif-body">
                <div class="lp-notif-top">
                  <span class="lp-notif-t">{{ n.t }}</span>
                  <span class="lp-notif-ago">{{ n.ago }}</span>
                </div>
                <p class="lp-notif-d">{{ n.desc }}</p>
                <div class="lp-notif-game">
                  <lp-fallback-image [src]="n.game.thumbnail" alt="" />
                  <span>{{ n.game.title }}</span>
                </div>
              </div>
              @if (n.unread) {
                <span class="lp-notif-dot" aria-label="Non letta"></span>
              }
            </button>
          }
        </div>
        <div class="lp-pop-f">
          <button type="button">Vedi tutte le notifiche →</button>
        </div>
      </div>
    }
  `,
})
export class NotificationsMenuComponent {
  readonly games = input.required<readonly Game[]>();
  readonly open = input<boolean>(false);
  readonly closed = output<void>();

  protected readonly items = computed(() => generateNotifications(this.games()));
  protected readonly unreadCount = computed(
    () => this.items().filter((n) => n.unread).length,
  );
}
