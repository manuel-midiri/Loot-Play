# Loot & Play

Hub esplorativo in stile Steam/Epic Games dedicato esclusivamente ai **giochi free-to-play**. Catalogo dinamico con dati live dall'API [FreeToGame](https://www.freetogame.com/api-doc), interfaccia dark "premium industriale" con accenti HUD verde acido, layout masonry asimmetrico responsive, e tutto il flusso navigazionale tipico di una vetrina di gaming moderna.

**Preview live → [loot-and-play.vercel.app/catalog](https://loot-and-play.vercel.app/catalog)**

![Home — Catalogo](docs/screenshots/01-catalog-desktop.png)

## Caratteristiche

- **Catalogo masonry** con card a span variabile (normal / tall / wide / hero) distribuiti deterministicamente per stabilità tra render.
- **Hover preview**: dopo ~380 ms sopra una card, crossfade automatico tra screenshot del gioco. Tre modalità (slider, ken-burns, static) selezionabili.
- **Hero carousel** auto-rotante con eyebrow HUD, glitch RGB sul titolo, particle drift, rail di 5 thumbnail laterali.
- **Live ticker marquee** con i titoli più giocati e il delta peak-24h.
- **Drawer dettaglio**: galleria screenshot, stat grid (rating, online, uscita, downloads), descrizione completa, requisiti minimi quando disponibili.
- **Filtri sidebar**: generi (con conteggio), piattaforme, slider rating minimo, chip filtri attivi rimovibili.
- **Wishlist** con cuore pulsante, contatore in header.
- **4 pagine**: Catalogo, Novità (timeline raggruppata per mese), Classifiche (podio top-3 + leaderboard con barre proporzionali), Eventi (countdown live).
- **Notifiche e profilo** in dropdown sull'header con avatar SVG geometrico deterministico.
- **Mobile menu fullscreen** con burger animato che si trasforma in X.
- **WCAG AA**: focus-visible, aria-labels, keyboard navigation, `prefers-reduced-motion` rispettato.
- **API live** con fallback automatico su 50 titoli mock se i proxy CORS non rispondono.

## Stack

- **Angular 21.2** zoneless con signals e standalone components
- **TypeScript** strict (`noUncheckedIndexedAccess`, `strictTemplates`, etc.)
- **Vitest** come test runner
- **CSS custom** con design system `oklch()`-based (no UI library)
- **HttpClient with fetch** per le chiamate API

## Screenshot

### Catalogo

Hero carousel, ticker, trending row, masonry grid asimmetrica con sidebar filtri.

![Catalogo desktop](docs/screenshots/01-catalog-desktop.png)

### Novità

Timeline verticale raggruppata per mese, ogni release con data badge, immagine, descrizione e wishlist quick-action.

![Novità desktop](docs/screenshots/02-novita-desktop.png)

### Classifiche

Podio top-3 con anelli rotanti dashed (oro/argento/bronzo). Tab Più giocati / Top rated / New entries. Leaderboard con barre proporzionali e trend ▲/▼.

![Classifiche desktop](docs/screenshots/03-classifiche-desktop.png)

### Eventi

Card eventi con countdown live (giorni/ore/min/sec aggiornati ogni secondo). Quattro tipi (Giveaway / Free Weekend / Tornei / Stagioni) con accenti colore.

![Eventi desktop](docs/screenshots/04-eventi-desktop.png)

### Mobile

Menu mobile a schermo intero con burger ↔ X animato, search bar, link nav, footer build info.

| Catalogo | Menu | Eventi |
|---|---|---|
| ![Catalogo mobile](docs/screenshots/05-catalog-mobile.png) | ![Menu mobile](docs/screenshots/08-mobile-menu.png) | ![Eventi mobile](docs/screenshots/09-eventi-mobile.png) |

| Novità | Classifiche |
|---|---|
| ![Novità mobile](docs/screenshots/06-novita-mobile.png) | ![Classifiche mobile](docs/screenshots/07-classifiche-mobile.png) |

## Architettura

**Atomic Design + Feature folders + light Domain layer**, scelta per progetti medi (4 pagine, dominio leggero, single bounded context, read-heavy).

```
src/app/
├── core/
│   ├── api/                      # FreeToGameApi (CORS proxy chain)
│   └── state/                    # CatalogStore, UIStore, DrawerStore, MobileNavStore
├── domain/                       # Pure types + helpers (no Angular)
│   ├── game.model.ts
│   ├── stats.ts                  # syntheticStats, hashCode, formatPlayers, spanFor
│   ├── event.model.ts
│   ├── notification.model.ts
│   └── mock-games.ts
├── shared/ui/
│   ├── atoms/                    # Icon, PulseDot, RatingBar, AnimatedNumber, Chip, Tag
│   ├── molecules/                # PlatformBadge, GeoAvatar, Countdown, FallbackImage
│   └── organisms/                # Header, Sidebar, Hero, GameCard, CardMedia,
│                                 # Drawer, Ticker, TrendingRow, NotificationsMenu,
│                                 # UserMenu, MobileNav
├── features/
│   ├── catalog/catalog.page.ts
│   ├── new-releases/new-releases.page.ts
│   ├── rankings/rankings.page.ts
│   └── events/events.page.ts
├── app.config.ts                 # zoneless, router, httpClient
├── app.routes.ts                 # 4 lazy-loaded routes
└── app.ts                        # Header + MobileNav + RouterOutlet + Drawer
```

### Convenzioni applicate

- File naming v21+: `header.ts` non `header.component.ts`. Class name `HeaderComponent` mantenuto sui componenti per leggibilità.
- Standalone components ovunque, **niente NgModules**.
- `signal()` / `computed()` / `effect()` per tutto lo stato. Nessun `Subject` per UI state.
- `input()` / `output()` come funzioni, mai decorator.
- `inject()` ovunque, mai constructor injection.
- `ChangeDetectionStrategy.OnPush` su ogni componente.
- Native control flow `@if` / `@for` / `@switch`, mai `*ngIf`.
- `protected readonly` per i membri esposti solo al template.
- Path alias `@core/@domain/@shared/@features` configurati in `tsconfig.json`.
- A11y: aria-label, aria-expanded, aria-modal, focus-visible, role corretti, `prefers-reduced-motion`.

### State management

Signal-based facades in `core/state/`:

- `CatalogStore` — giochi caricati una volta, source `live`/`mock`, wishlist set.
- `UIStore` — query/sort/layout condivisi tra `Header` e `CatalogPage`.
- `DrawerStore` — gioco aperto nel drawer dettaglio.
- `MobileNavStore` — apertura menu mobile (estratto fuori dall'header per evitare il containing block creato da `backdrop-filter`).

## API e CORS

FreeToGame **non espone header CORS**, quindi le richieste dirette dal browser vengono bloccate. Il client (`core/api/free-to-game.api.ts`) chiama in sequenza tre proxy pubblici e usa il primo che risponde:

1. `api.codetabs.com` (più veloce nei test, ~350 ms con 408 giochi)
2. `corsproxy.io`
3. `api.allorigins.win`

Se tutti falliscono, fallback automatico su 50 titoli mock locali. Nessun errore CORS in console grazie al `catchError` interno e alla cache in-memory per `URL` chiamati.

## Getting started

### Requisiti

- Node 22 LTS o superiore
- npm 10+

### Installazione

```bash
npm install
```

### Sviluppo

```bash
npm start
```

App disponibile su [http://localhost:4200](http://localhost:4200). HMR attivo, change detection zoneless.

### Build di produzione

```bash
npm run build
```

Output in `dist/LootAndPlay/`. Bundle iniziale ~95 kB transfer (gzip), 4 route lazy-loaded ~2 kB ciascuna.

### Test

```bash
npm test
```

## Design system

Token CSS custom in `src/styles.css`:

| Token | Valore | Uso |
|---|---|---|
| `--bg-0` / `--bg-1` / `--bg-2` / `--bg-3` | `#06070a` → `#181c25` | Sfondi e card |
| `--acc` | `oklch(0.86 0.18 145)` | Verde acido — accent primario |
| `--info` | `oklch(0.82 0.15 220)` | Cyan — stati interattivi |
| `--warn` | `oklch(0.80 0.16 65)` | Ambra — highlight ranking |
| `--hot` | `oklch(0.70 0.22 25)` | Hot/trending |
| `--new` | `oklch(0.85 0.16 80)` | Tag NEW |

Font stack:
- **Display** — Space Grotesk 400/500/600/700
- **Body** — Inter 400/500/600
- **HUD/Mono** — JetBrains Mono 400/500/600/700

## Crediti

- Design originale: Claude Design (claude.ai/design) — bundle handoff `Loot & Play.html` portato verbatim in Angular.
- Dati: [FreeToGame API](https://www.freetogame.com/api-doc) (gratuita, no API key).
- Tipografia: Google Fonts.
