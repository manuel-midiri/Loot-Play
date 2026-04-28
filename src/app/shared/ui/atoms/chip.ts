import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lp-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'lp-chip' },
})
export class ChipComponent {}
