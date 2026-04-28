import type { Game, GameStats, GridDensity, CardSpan } from './game.model';

const NEW_THRESHOLD = new Date('2024-06-01').getTime();

export function hashCode(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = (((h << 5) - h) + value.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function syntheticStats(game: Game): GameStats {
  const seed = hashCode(String(game.id) + (game.title ?? ''));
  const rating = 65 + (seed % 35);
  const playersBase = 800 + (seed % 240_000);
  const trending = seed % 10 > 6;
  const isNew = !!game.release_date && new Date(game.release_date).getTime() > NEW_THRESHOLD;
  const peak24h = Math.round(playersBase * (1.1 + ((seed % 50) / 100)));
  const downloads = Math.round(playersBase * (8 + (seed % 30)));
  const wishlists = Math.round(playersBase * (0.4 + ((seed % 60) / 100)));
  return { rating, playersOnline: playersBase, trending, isNew, peak24h, downloads, wishlists };
}

export function formatPlayers(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return String(n);
}

export function spanFor(game: Game, density: GridDensity): CardSpan {
  const seed = hashCode(String(game.id) + (game.title ?? ''));
  const r = seed % 100;
  if (density === 'sparse') {
    if (r < 18) return 'hero';
    if (r < 40) return 'wide';
    if (r < 65) return 'tall';
    return 'normal';
  }
  if (density === 'dense') {
    if (r < 6) return 'wide';
    if (r < 18) return 'tall';
    return 'normal';
  }
  if (r < 10) return 'hero';
  if (r < 25) return 'wide';
  if (r < 45) return 'tall';
  return 'normal';
}

export function trendDelta(stats: GameStats): number {
  return ((stats.peak24h - stats.playersOnline) / stats.playersOnline) * 100;
}
