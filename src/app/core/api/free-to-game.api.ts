import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, isDevMode } from '@angular/core';
import { firstValueFrom, timeout, catchError, of } from 'rxjs';

import type { Game } from '@domain/game.model';
import { MOCK_GAMES } from '@domain/mock-games';

const FTG_BASE = 'https://www.freetogame.com/api';
const REQUEST_TIMEOUT_MS = 6000;

const PROXIES: ReadonlyArray<(url: string) => string> = [
  (u) => 'https://api.codetabs.com/v1/proxy/?quest=' + encodeURIComponent(u),
  (u) => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
  (u) => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
];

export interface GamesResult {
  readonly games: readonly Game[];
  readonly source: 'live' | 'mock';
}

/**
 * FreeToGame doesn't expose CORS headers, so direct browser fetches always fail.
 * We go through public proxies (codetabs first — fastest in our tests) and fall
 * back to a 50-title local mock if every proxy is unreachable.
 */
@Injectable({ providedIn: 'root' })
export class FreeToGameApi {
  readonly #http = inject(HttpClient);
  readonly #cache = new Map<string, unknown>();

  async fetchAllGames(): Promise<GamesResult> {
    const data = await this.#fetchJson<readonly Game[]>(`${FTG_BASE}/games`);
    if (Array.isArray(data) && data.length > 0) {
      return { games: data, source: 'live' };
    }
    return { games: MOCK_GAMES, source: 'mock' };
  }

  async fetchGameDetail(id: number): Promise<Game | null> {
    const data = await this.#fetchJson<Game>(`${FTG_BASE}/game?id=${id}`);
    if (data && typeof data === 'object' && 'id' in data) {
      return data;
    }
    return MOCK_GAMES.find((g) => g.id === id) ?? null;
  }

  async #fetchJson<T>(url: string): Promise<T | null> {
    const cached = this.#cache.get(url);
    if (cached !== undefined) return cached as T;

    for (const proxy of PROXIES) {
      const data = await this.#tryFetch<T>(proxy(url));
      if (data) {
        this.#cache.set(url, data);
        return data;
      }
    }
    return null;
  }

  async #tryFetch<T>(url: string): Promise<T | null> {
    try {
      return await firstValueFrom(
        this.#http.get<T>(url).pipe(
          timeout(REQUEST_TIMEOUT_MS),
          catchError((err: HttpErrorResponse | unknown) => {
            if (isDevMode()) {
              const status =
                err instanceof HttpErrorResponse ? err.status : 'network';
              console.debug('[FreeToGame] proxy failed:', status, url);
            }
            return of(null);
          }),
        ),
      );
    } catch {
      return null;
    }
  }
}
