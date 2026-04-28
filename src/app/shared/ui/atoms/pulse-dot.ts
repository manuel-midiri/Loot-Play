import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lp-pulse-dot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: { class: 'lp-pulse', 'aria-hidden': 'true' },
})
export class PulseDotComponent {}
