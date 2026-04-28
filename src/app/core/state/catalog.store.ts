import { Injectable, computed, inject, signal } from '@angular/core';

import { FreeToGameApi } from '@core/api/free-to-game.api';
import type { Game, GameSource } from '@domain/game.model';

@Injectable({ providedIn: 'root' })
export class CatalogStore {
  readonly #api = inject(FreeToGameApi);

  readonly #games = signal<readonly Game[]>([]);
  readonly #source = signal<GameSource | null>(null);
  readonly #loading = signal(true);
  readonly #wishlist = signal<ReadonlySet<number>>(new Set());

  readonly games = this.#games.asReadonly();
  readonly source = this.#source.asReadonly();
  readonly loading = this.#loading.asReadonly();
  readonly wishlist = this.#wishlist.asReadonly();
  readonly wishlistCount = computed(() => this.#wishlist().size);

  async load(): Promise<void> {
    this.#loading.set(true);
    const { games, source } = await this.#api.fetchAllGames();
    this.#games.set(games);
    this.#source.set(source);
    this.#loading.set(false);
  }

  isWished(id: number): boolean {
    return this.#wishlist().has(id);
  }

  toggleWish(id: number): void {
    this.#wishlist.update((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
}
