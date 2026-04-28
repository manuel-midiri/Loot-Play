export interface Screenshot {
  readonly id?: number;
  readonly image: string;
}

export interface MinimumSystemRequirements {
  readonly os?: string;
  readonly processor?: string;
  readonly memory?: string;
  readonly graphics?: string;
  readonly storage?: string;
}

export interface Game {
  readonly id: number;
  readonly title: string;
  readonly thumbnail: string;
  readonly short_description: string;
  readonly description?: string;
  readonly genre: string;
  readonly platform: string;
  readonly publisher: string;
  readonly developer: string;
  readonly release_date: string;
  readonly screenshots?: readonly Screenshot[];
  readonly minimum_system_requirements?: MinimumSystemRequirements;
  readonly freetogame_profile_url?: string;
  readonly game_url?: string;
}

export type GameSource = 'live' | 'mock';

export interface GameStats {
  readonly rating: number;
  readonly playersOnline: number;
  readonly trending: boolean;
  readonly isNew: boolean;
  readonly peak24h: number;
  readonly downloads: number;
  readonly wishlists: number;
}

export type CardSpan = 'normal' | 'tall' | 'wide' | 'hero' | 'list';
export type GridDensity = 'sparse' | 'balanced' | 'dense';
export type HoverMode = 'slider' | 'kenburns' | 'static';
export type LayoutMode = 'masonry' | 'list';
export type SortMode = 'popular' | 'new' | 'alpha' | 'rating';

export interface CatalogFilters {
  readonly genres: ReadonlySet<string>;
  readonly platforms: ReadonlySet<string>;
  readonly minRating: number;
}
