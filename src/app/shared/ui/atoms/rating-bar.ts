import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'lp-rating-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="lp-rating-bar" [attr.aria-label]="'Rating ' + value() + ' su 100'" role="meter"
          [attr.aria-valuenow]="value()" aria-valuemin="0" aria-valuemax="100">
      <i [style.width.%]="value()"></i>
    </span>
    @if (showNumber()) {
      <span class="lp-rating-num">{{ value() }}</span>
    }
  `,
  host: { class: 'lp-rating' },
})
export class RatingBarComponent {
  readonly value = input.required<number>();
  readonly showNumber = input<boolean>(true);
}
