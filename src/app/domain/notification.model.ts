import type { Game } from './game.model';
import type { IconName } from '@shared/ui/atoms/icon.icons';
import { hashCode } from './stats';

export type NotifColor = 'acc' | 'warn' | 'info' | 'hot';

export interface AppNotification {
  readonly id: string;
  readonly i: IconName;
  readonly t: string;
  readonly desc: string;
  readonly ago: string;
  readonly color: NotifColor;
  readonly unread: boolean;
  readonly game: Game;
}

interface Template {
  readonly i: IconName;
  readonly t: string;
  readonly d: (g: Game) => string;
  readonly m: number;
  readonly color: NotifColor;
}

const templates: readonly Template[] = [
  {
    i: 'gift',
    t: 'DROP RICEVUTO',
    d: (g) => `Nuovo bundle gratuito per ${g.title}`,
    m: 4,
    color: 'acc',
  },
  {
    i: 'flame',
    t: 'IN TENDENZA',
    d: (g) => {
      const seed = hashCode(g.title);
      const pct = 40 + (seed % 60);
      return `${g.title} è esploso: +${pct}% giocatori oggi`;
    },
    m: 22,
    color: 'hot',
  },
  {
    i: 'trophy',
    t: 'TORNEO LIVE',
    d: (g) => `Iscrizioni aperte: ${g.title} Pro Series`,
    m: 95,
    color: 'warn',
  },
  {
    i: 'sparkles',
    t: 'PATCH RILASCIATA',
    d: (g) => `${g.title} v2.${(hashCode(g.title) % 9) + 1} disponibile`,
    m: 180,
    color: 'info',
  },
  {
    i: 'users',
    t: 'AMICI ONLINE',
    d: (g) => `3 amici stanno giocando a ${g.title}`,
    m: 320,
    color: 'info',
  },
  {
    i: 'calendar',
    t: 'EVENTO IN ARRIVO',
    d: (g) => `Free Weekend di ${g.title} parte tra 24h`,
    m: 600,
    color: 'acc',
  },
];

function timeAgo(minutes: number): string {
  if (minutes < 60) return `${minutes}m fa`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h fa`;
  return `${Math.floor(minutes / 1440)}g fa`;
}

export function generateNotifications(games: readonly Game[]): AppNotification[] {
  if (games.length === 0) return [];
  return templates.map((tpl, i) => {
    const g = games[(i * 7) % games.length]!;
    return {
      id: 'n-' + i,
      i: tpl.i,
      t: tpl.t,
      desc: tpl.d(g),
      m: tpl.m,
      ago: timeAgo(tpl.m),
      color: tpl.color,
      unread: i < 4,
      game: g,
    };
  });
}
