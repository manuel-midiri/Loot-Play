export type IconName =
  | 'search'
  | 'heart'
  | 'heartFill'
  | 'flame'
  | 'bolt'
  | 'star'
  | 'arrow'
  | 'arrowLeft'
  | 'close'
  | 'grid'
  | 'list'
  | 'play'
  | 'windows'
  | 'browser'
  | 'download'
  | 'bell'
  | 'sort'
  | 'trophy'
  | 'calendar'
  | 'sparkles'
  | 'clock'
  | 'gift'
  | 'users'
  | 'chart'
  | 'trending'
  | 'target'
  | 'crown';

export const ICON_PATHS: Record<IconName, string> = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-3.5-3.5"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/>',
  heartFill: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" fill="currentColor"/>',
  flame: '<path d="M12 3s-1 3.5-3 5.5-3 4-3 6.5a6 6 0 1 0 12 0c0-3-2-4.5-3-7 0 1.5-1 2.5-2 2.5C12 7 12 3 12 3Z"/>',
  bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z"/>',
  star: '<path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6.1L12 16.9l-5.3 2.8 1-6.1L3.3 9.4l6-.8L12 3Z"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  close: '<path d="M6 6 18 18"/><path d="M18 6 6 18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  play: '<path d="M7 4v16l13-8L7 4Z" fill="currentColor"/>',
  windows: '<path d="M3 5l8-1.2v8.2H3V5z"/><path d="M11 3.7L21 2.5v9H11V3.7z"/><path d="M3 13.2h8v8.2L3 20V13.2z"/><path d="M11 13.2h10v8.4L11 20.8v-7.6z"/>',
  browser: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
  download: '<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5L6 16Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  sort: '<path d="M7 4v16"/><path d="m3 8 4-4 4 4"/><path d="M17 20V4"/><path d="m13 16 4 4 4-4"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0V4z"/><path d="M5 6H3v2a3 3 0 0 0 3 3"/><path d="M19 6h2v2a3 3 0 0 1-3 3"/><path d="M10 16h4v4h-4z"/><path d="M8 20h8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/>',
  sparkles: '<path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gift: '<rect x="3" y="9" width="18" height="11" rx="1.5"/><path d="M3 13h18"/><path d="M12 9v11"/><path d="M8 9c-2 0-3-1.5-3-3s1.5-3 3-3c2 0 4 3 4 6"/><path d="M16 9c2 0 3-1.5 3-3s-1.5-3-3-3c-2 0-4 3-4 6"/>',
  users: '<circle cx="9" cy="9" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="8" r="2.5"/><path d="M14 14a4 4 0 0 1 7 3"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 14v4"/><path d="M11 9v9"/><path d="M15 12v6"/><path d="M19 6v12"/>',
  trending: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  crown: '<path d="m3 8 4 4 5-7 5 7 4-4v10H3V8Z"/>',
};
