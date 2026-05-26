# Musasa Hills Lodge Management App

Boutique lodge operations and guest experience platform for **Musasa Hills**, Matobo Hills, Zimbabwe. PWA targeting `file://` protocol for offline use in a remote safari lodge.

**Open:** `file:///C:/.../index.html` (one file — root `index.html` loads the full app from `dist/`)

---

## Quick Start

```bash
npm install        # Install dependencies
npm run dev        # Vite dev server at http://localhost:5173 (live reload)
npm run build      # Production build → refresh `index.html` to see changes
npm test           # Vitest (53 tests)
```

---

## How the App Opens (Critical)

The user opens **one file** via `file://`:

```
file:///C:/Users/Kudzanai/Documents/2025/App Developments/Musasa Hills App Build/index.html
```

This `index.html` is NOT the dev entry — it is **rewritten by the postbuild script** to load from `./dist/`:

```html
<script defer src="./dist/assets/index-<hash>.js"></script>
```

**Workflow:** Make source edits → `npm run build` → refresh `index.html` in browser.

---

## Build Chain (4 Steps)

```
npm run build
  │
  ├── 1. Copy _index.dev.html → index.html      (template for Vite)
  ├── 2. node scripts/copy-activities.cjs         (copies 37 media files from user's source folder)
  ├── 3. vite build                               (bundles app → dist/)
  └── 4. node scripts/postbuild.cjs               (rewrites root index.html with ./dist/ paths)
```

### Key files

| File | Purpose |
|------|---------|
| `_index.dev.html` | Vite dev entry template — copied to `index.html` before each build |
| `index.html` (root) | Production entry — rewritten by postbuild, opened by user |
| `dist/index.html` | Vite's build output — read by postbuild to extract hashed filenames |
| `scripts/postbuild.cjs` | Extracts hash from `dist/index.html`, writes root `index.html` with `./dist/` paths |
| `scripts/copy-activities.cjs` | Copies 37 media files from source folder, generates `activities/manifest.json` |

---

## Architecture

```
src/
├── App.jsx                 Route tree — PublicShell + StaffDashboard
├── main.jsx                Entry point (HashRouter, QueryClient, AuthProvider)
│
├── auth/
│   └── AuthContext.jsx      Auth: staff boolean, loginWithPin('1234'), logout()
│
├── components/
│   ├── shell/
│   │   ├── PublicShell.jsx     5-tab bottom nav (icons only) + <Outlet>
│   │   └── StaffDashboard.jsx  Full-screen takeover, 12-module sidebar + <Outlet>
│   ├── feed/
│   │   └── FeedPost.jsx        Public feed post card (image, actions, caption)
│   ├── shared/
│   │   ├── Icon.jsx            SVG icon component (reads icon-data.json)
│   │   ├── ErrorBoundary.jsx   Catches render errors
│   │   └── ...
│   └── states/
│       ├── index.jsx           resolveState(stateId) — component resolution chain
│       ├── wireframeRenderer.jsx  Scoped HTML renderer with .wf CSS
│       └── …                   Individual state components
│
├── data/
│   ├── appMap.js           moduleTabs (12), stateGroups, stateLabels
│   ├── wireframeData.js    77 wireframe HTML strings for "missing" states
│   └── mockData.js         Seed data for feed posts, rooms, bookings, etc.
│
├── hooks/
│   ├── useActivitiesMedia.js  Fetches activities manifest.json
│   └── …
│
├── lib/
│   ├── icon-data.json     43 SVG icon definitions
│   ├── constants.js        App-wide constants
│   └── mockDb.js           In-memory CRUD wrapper + localStorage persistence
│
├── pages/
│   ├── FeedPage.jsx           Public promo feed (logo + scrollable posts)
│   ├── ActivitiesFeedPage.jsx Media grid with tap-to-float lightbox
│   ├── BookingCalendarPage.jsx Rooms/booking calendar
│   ├── MenuPage.jsx           Menu page (About, Events, Weddings, Gallery, Guest Portal, Staff)
│   ├── AboutPage.jsx          About the lodge
│   ├── EventsPage.jsx         Events
│   ├── WeddingsPage.jsx       Weddings
│   ├── GalleryPage.jsx        Public photo gallery
│   ├── GuestPortalPage.jsx    Guest portal
│   ├── AnalyticsPage.jsx      Staff: analytics dashboard
│   ├── RoomsPage.jsx          Staff: rooms
│   ├── BookingsPage.jsx       Staff: bookings
│   ├── RevenuePage.jsx        Staff: revenue
│   ├── StockPage.jsx          Staff: stock
│   ├── TransitPage.jsx        Staff: transit
│   ├── GlobalPage.jsx         Staff: global settings
│   ├── GuestsPage.jsx         Staff: guest management
│   ├── CommsPage.jsx          Staff: communications
│   ├── SettingsPage.jsx       Staff: settings hub
│   ├── StaffMediaPage.jsx     Staff: media/gallery manager
│   ├── MissingPage.jsx        Wireframe viewer for 77 unbuilt states
│   └── StateDetailPage.jsx    Wireframe state detail view (resolveState)
│
└── styles.css              All app styles (~892 lines)
```

---

## Routes

### Public Shell (`<PublicShell>` — 5-tab bottom nav)

| Tab | Route `#/...` | Page | Description |
|-----|--------------|------|-------------|
| Hash | `/` | FeedPage | Instagram-style promo feed |
| Zap | `/activities` | ActivitiesFeedPage | Media grid, tap to float |
| Bed | `/rooms` | BookingCalendarPage | Rooms + booking calendar |
| Menu | `/menu` | MenuPage | Links + Staff password entry |

### Menu Page Links (from `#/menu`)

| Route `#/...` | Page | Description |
|--------------|------|-------------|
| `/about` | AboutPage | Lodge description |
| `/events` | EventsPage | Events info |
| `/weddings` | WeddingsPage | Weddings info |
| `/gallery` | GalleryPage | Public photo gallery |
| `/guest` | GuestPortalPage | Guest portal forms |
| Staff button | — | Password overlay: type `1234` → navigate to `/staff` |

### Staff Dashboard (`<StaffDashboard>` — full-screen takeover)

Password `1234` unlocks **12 sidebar modules**:

| # | Sidebar label | Route `#/staff/...` | Page |
|---|--------------|---------------------|------|
| 1 | Analytics | `/staff/analytics` | AnalyticsPage |
| 2 | Rooms | `/staff/rooms` | RoomsPage |
| 3 | Bookings | `/staff/bookings` | BookingsPage |
| 4 | Revenue | `/staff/revenue` | RevenuePage |
| 5 | Stock | `/staff/stock` | StockPage |
| 6 | Transit | `/staff/transit` | TransitPage |
| 7 | Global | `/staff/global` | GlobalPage |
| 8 | Guests | `/staff/guests` | GuestsPage |
| 9 | Comms | `/staff/comms` | CommsPage |
| 10 | Gallery | `/staff/gallery` | StaffMediaPage |
| 11 | Settings | `/staff/settings` | SettingsPage |
| 12 | Missing/Wireframes | `/staff/missing` | MissingPage |

Each module except Analytics also has `/:stateId` sub-routes for wireframe state detail (e.g. `/staff/rooms/room-1` → StateDetailPage).

**"Back to Public"** button in sidebar logs out and navigates to `#/`.

---

## Authentication

Drastically simplified from the original 4-PIN role system:

| What | Value |
|------|-------|
| Staff password | `1234` (hardcoded, single admin role) |
| Login | Enter `1234` on Menu page Staff section → `navigate('/staff')` |
| Logout | "Back to Public" in staff sidebar → `logout()` → `navigate('/')` |
| State | Stored in `AuthContext` as a boolean `staff` + `user` object |
| Persistence | `localStorage` key `mh_user` |

---

## Data Layer

| File | Purpose |
|------|---------|
| `src/data/mockData.js` | Seed data — feed posts, rooms, bookings, stock, transit, etc. |
| `src/lib/mockDb.js` | In-memory CRUD wrapper over seed data, persists to localStorage |
| `src/data/appMap.js` | `moduleTabs` (12 entries), `stateGroups`, `stateLabels` |
| `src/data/wireframeData.js` | 77 wireframe HTML strings for unbuilt states |
| No real backend | Everything is client-side mock + localStorage |

---

## State / Wireframe System

113 wireframe states originally from an external design tool. Split across groups:

| Group | State IDs | Rendered by |
|-------|-----------|-------------|
| `analytics` | A1-A6 | AnalyticsPage |
| `rooms` | room-* | RoomsPage |
| `bookings` | B1-B3 | BookingsPage |
| `revenue` | R1-R6 | RevenuePage |
| `stock` | S1-S5 | StockPage |
| `transit` | T1-T4 | TransitPage |
| `global` | G1-G5 | GlobalPage |
| `gallery` | GA1-GA8 | StaffMediaPage |
| `settings` | S1-S6, PM1, TX1, BR1 | SettingsPage |
| `guests` | GU1-GU5, GQ1-GQ6, GM1, GM2 | GuestsPage |
| `comms` | CM3, CM4, BM1 | CommsPage |
| `missing` | 77 remaining | MissingPage + StateDetailPage |

**Resolution chain** (`resolveState` in `src/components/states/index.jsx`):
1. Check `stateComponents` map (real React components)
2. Fall back to `wireframeData[key?.toUpperCase()]` (HTML strings)
3. Fall back to `MissingStatePlaceholder`
4. Fall back to `EmptyPlaceholder`

---

## Icon System

All icons are local SVGs — no external icon dependencies.

| File | Details |
|------|---------|
| `src/lib/icon-data.json` | 43 SVG path definitions |
| `src/components/shared/Icon.jsx` | `<Icon name="bed" size={18} />` — renders inline SVG |

Icons: hash, zap, bed, menu, info, calendar, heart, upload, user, log-in, lock, arrow-right, arrow-left, search, chevron-left, chevron-right, x, plus, home, settings, bell, mail, camera, image, clock, star, share, download, edit, trash, check, alert-circle, refresh-cw, play, pause, maximize, minimize, message-square, users, phone, map-pin, shield

---

## Activities Media

37 media files from the user's source folder are **auto-copied on each build**:

```
C:\Users\Kudzanai\...\Sort Images\Activities\ → public/assets/activities/
```

A `manifest.json` is generated listing all filenames. The app reads it at runtime via `useActivitiesMedia` hook.

---

## PWA

| Feature | Status |
|---------|--------|
| Service worker | Generated by `vite-plugin-pwa` (Workbox) |
| Precached entries | 21 (2109 KiB) |
| Offline mode | Service worker loaded, but SW registration **disabled when `file://`** |
| Install prompt | Not triggered on `file://` |
| Background sync | Mock implementation only (no real backend) |

---

## Style System

Single CSS file: `src/styles.css` (~892 lines). Key sections:

| Section (approx line) | Purpose |
|----------------------|---------|
| 1-80 | Reset, variables, typography |
| 81-180 | Layout, public shell, bottom nav |
| 181-280 | Feed posts, activity cards |
| 281-400 | Activities grid, lightbox |
| 401-500 | Booking calendar, room cards |
| 501-585 | Static pages, about, events, wedgings |
| 586-658 | Menu items, staff PIN row |
| 660-780 | Staff dashboard, sidebar, module content |
| 781-892 | Wireframe states, utilities |

Variables: `--mh-green` (#2A5D3A), `--mh-gold` (#B6964D), `--mh-border`, `--mh-light`, `--mh-bg`.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 18 |
| Bundler | Vite 5 |
| Router | react-router-dom 6 (HashRouter) |
| Animations | framer-motion |
| HTTP/data | @tanstack/react-query |
| Testing | Vitest + @testing-library/react |
| PWA | vite-plugin-pwa (Workbox) |
| Icons | Custom SVG via icon-data.json |
| Backend | None (mockDb.js + localStorage) |

---

## Notable Constraints

1. **`file://` protocol** — HashRouter required (no server-side URL handling). Service worker registration skipped on `file://`. All asset paths are relative (`./dist/...`).
2. **No remote resources** — Zero external URLs, CDNs, or API calls. Everything local.
3. **Bottom nav** — 4 tabs, **icons only** (no labels), active state via `bn5-active` class.
4. **Feed posts** — Images have `padding: 1px` (shows `#0a0a0a` background as a 1px border). No category badge. Header has logo only (no wordmark).
5. **Staff is a full-screen takeover** — `StaffDashboard` covers entire viewport with sidebar nav. Public bottom nav is invisible during staff use.
6. **Build must run after every change** — Source edits → `npm run build` → refresh `index.html`. Dev server (`npm run dev`) on port 5173 provides live reload as alternative.

---

## Original HTML Wireframe Files

All `musasa_*.html` and `index-wireframe-controller.html` files from the original design have been moved to `assets/wireframes/` to keep the root directory clean. They are not loaded by the app — the wireframe content has been inlined into `src/data/wireframeData.js`.
