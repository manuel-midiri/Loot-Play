import { Injectable, signal } from '@angular/core';

import type { LayoutMode, SortMode } from '@domain/game.model';

@Injectable({ providedIn: 'root' })
export class UIStore {
  readonly query = signal('');
  readonly sort = signal<SortMode>('popular');
  readonly layout = signal<LayoutMode>('masonry');

  setQuery(value: string): void {
    this.query.set(value);
  }
  setSort(value: SortMode): void {
    this.sort.set(value);
  }
  setLayout(value: LayoutMode): void {
    this.layout.set(value);
  }
}
