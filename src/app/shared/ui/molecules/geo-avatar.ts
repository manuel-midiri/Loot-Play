import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { hashCode } from '@domain/stats';

@Component({
  selector: 'lp-geo-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg class="lp-avatar-svg" [attr.width]="size()" [attr.height]="size()"
    viewBox="0 0 40 40" [innerHTML]="markup()"></svg>`,
})
export class GeoAvatarComponent {
  readonly name = input<string>('RG');
  readonly seed = input<string>('raptor');
  readonly size = input<number>(32);

  readonly #sanitizer = inject(DomSanitizer);

  protected readonly markup = computed<SafeHtml>(() => {
    const s = this.seed();
    const initials = this.name().slice(0, 2).toUpperCase();
    const h = hashCode(s);
    const hue1 = h % 360;
    const hue2 = (hue1 + 60) % 360;
    const id = 'av-' + s.replace(/[^a-zA-Z0-9_-]/g, '');
    const gridId = 'av-grid-' + s.replace(/[^a-zA-Z0-9_-]/g, '');
    const svg = `
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="oklch(0.78 0.16 ${hue1})"/>
          <stop offset="100%" stop-color="oklch(0.62 0.20 ${hue2})"/>
        </linearGradient>
        <pattern id="${gridId}" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 0 L6 0 M0 0 L0 6" stroke="rgba(0,0,0,0.18)" stroke-width="0.5"/>
        </pattern>
      </defs>
      <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="url(#${id})"/>
      <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="url(#${gridId})"/>
      <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="0.6"/>
      <text x="20" y="25" text-anchor="middle" font-family="'Space Grotesk', sans-serif"
            font-size="13" font-weight="700" fill="rgba(0,0,0,0.85)" letter-spacing="-0.5">
        ${initials}
      </text>`;
    return this.#sanitizer.bypassSecurityTrustHtml(svg);
  });
}
