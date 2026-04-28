import { Injectable, signal } from '@angular/core';
import type { Game } from '@domain/game.model';

@Injectable({ providedIn: 'root' })
export class DrawerStore {
  readonly #openGame = signal<Game | null>(null);
  readonly openGame = this.#openGame.asReadonly();

  open(game: Game): void {
    this.#openGame.set(game);
  }

  close(): void {
    this.#openGame.set(null);
  }
}
