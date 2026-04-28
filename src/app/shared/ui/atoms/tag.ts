import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type TagVariant = 'hot' | 'new';

@Component({
  selector: 'lp-tag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'lp-tag',
    '[class.lp-tag-hot]': 'isHot()',
    '[class.lp-tag-new]': 'isNew()',
  },
})
export class TagComponent {
  readonly variant = input.required<TagVariant>();
  protected readonly isHot = computed(() => this.variant() === 'hot');
  protected readonly isNew = computed(() => this.variant() === 'new');
}
