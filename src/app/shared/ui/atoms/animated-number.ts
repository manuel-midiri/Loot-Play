import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'lp-animated-number',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '{{ formatted() }}',
  host: { class: 'lp-anim-num' },
})
export class AnimatedNumberComponent {
  readonly value = input.required<number>();
  readonly duration = input<number>(900);

  protected readonly current = signal(0);
  readonly #destroyRef = inject(DestroyRef);
  #raf: number | null = null;

  constructor() {
    effect(() => {
      const target = this.value();
      const dur = this.duration();
      if (this.#raf !== null) cancelAnimationFrame(this.#raf);
      const start = performance.now();
      const from = 0;
      const tick = (t: number) => {
        const k = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        this.current.set(from + (target - from) * eased);
        if (k < 1) this.#raf = requestAnimationFrame(tick);
        else this.#raf = null;
      };
      this.#raf = requestAnimationFrame(tick);
    });

    this.#destroyRef.onDestroy(() => {
      if (this.#raf !== null) cancelAnimationFrame(this.#raf);
    });
  }

  protected readonly formatted = (): string =>
    Math.round(this.current()).toLocaleString('it-IT');
}
