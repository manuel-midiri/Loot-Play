import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'lp-fallback-image',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!failed()) {
      <img
        [src]="src()"
        [alt]="alt()"
        [attr.loading]="loading()"
        [class]="imgClass()"
        (error)="failed.set(true)"
      />
    }
  `,
  host: { '[style.display]': '"contents"' },
})
export class FallbackImageComponent {
  readonly src = input.required<string>();
  readonly alt = input<string>('');
  readonly loading = input<'lazy' | 'eager'>('lazy');
  readonly imgClass = input<string>('');
  protected readonly failed = signal(false);
}
