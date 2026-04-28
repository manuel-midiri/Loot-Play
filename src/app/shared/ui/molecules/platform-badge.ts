import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { IconComponent } from '@shared/ui/atoms/icon';
import type { IconName } from '@shared/ui/atoms/icon.icons';

interface PlatformItem {
  readonly key: IconName;
  readonly label: string;
}

@Component({
  selector: 'lp-platform-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="lp-plat">
      @for (item of items(); track item.key) {
        <span class="lp-plat-i" [title]="item.label">
          <lp-icon [name]="item.key" [size]="11" />
        </span>
      }
    </div>
  `,
})
export class PlatformBadgeComponent {
  readonly platform = input<string>('');

  protected readonly items = computed<readonly PlatformItem[]>(() => {
    const p = this.platform().toLowerCase();
    const out: PlatformItem[] = [];
    if (p.includes('windows') || p.includes('pc')) out.push({ key: 'windows', label: 'WIN' });
    if (p.includes('browser') || p.includes('web')) out.push({ key: 'browser', label: 'WEB' });
    if (out.length === 0) out.push({ key: 'windows', label: 'WIN' });
    return out;
  });
}
