import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'lp-countdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="lp-cd">
      @if (parts().d > 0) {
        <span class="lp-cd-i"><b>{{ pad(parts().d) }}</b><em>g</em></span>
      }
      <span class="lp-cd-i"><b>{{ pad(parts().h) }}</b><em>h</em></span>
      <span class="lp-cd-i"><b>{{ pad(parts().m) }}</b><em>m</em></span>
      <span class="lp-cd-i"><b>{{ pad(parts().s) }}</b><em>s</em></span>
    </span>
  `,
})
export class CountdownComponent {
  readonly to = input.required<number>();

  protected readonly now = signal(Date.now());
  protected readonly parts = computed(() => {
    const ms = Math.max(0, this.to() - this.now());
    return {
      d: Math.floor(ms / 86_400_000),
      h: Math.floor((ms % 86_400_000) / 3_600_000),
      m: Math.floor((ms % 3_600_000) / 60_000),
      s: Math.floor((ms % 60_000) / 1000),
    };
  });

  constructor() {
    const interval = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(interval));
  }

  protected pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
