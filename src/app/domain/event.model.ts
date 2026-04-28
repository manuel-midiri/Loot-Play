import type { Game } from './game.model';
import { hashCode } from './stats';

export type EventType = 'GIVEAWAY' | 'WEEKEND' | 'DOUBLE_XP' | 'SEASON' | 'TOURNAMENT' | 'BETA';
export type EventColor = 'acc' | 'warn' | 'info' | 'hot';

export interface LiveEvent {
  readonly id: string;
  readonly game: Game;
  readonly type: EventType;
  readonly label: string;
  readonly color: EventColor;
  readonly endsAt: number;
  readonly participants: number;
  readonly reward: string;
}

const TYPES: ReadonlyArray<{ type: EventType; label: string; color: EventColor }> = [
  { type: 'GIVEAWAY', label: 'STARTER PACK GRATIS', color: 'acc' },
  { type: 'WEEKEND', label: 'FREE WEEKEND', color: 'warn' },
  { type: 'DOUBLE_XP', label: 'DOUBLE XP', color: 'info' },
  { type: 'SEASON', label: 'NUOVA STAGIONE', color: 'acc' },
  { type: 'TOURNAMENT', label: 'TORNEO LIVE', color: 'hot' },
  { type: 'BETA', label: 'BETA APERTA', color: 'warn' },
];

const REWARDS = ['Skin epica', 'Currency premium', '7 giorni Pass', 'Drop garantito', 'Bundle starter'];

export function generateEvents(games: readonly Game[], now: number = Date.now()): LiveEvent[] {
  if (games.length === 0) return [];
  return games.slice(0, 8).map((g) => {
    const seed = hashCode(String(g.id) + 'evt');
    const t = TYPES[seed % TYPES.length]!;
    const offsetHours = 3 + (seed % 320);
    return {
      id: 'evt-' + g.id,
      game: g,
      type: t.type,
      label: t.label,
      color: t.color,
      endsAt: now + offsetHours * 3_600_000,
      participants: 2_000 + (seed % 80_000),
      reward: REWARDS[seed % REWARDS.length]!,
    };
  });
}
