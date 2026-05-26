# Musasa Hills Lodge — Complete App Build Plan
**For your IDE AI assistant — follow steps in order. Do not skip ahead.**

---

## OVERVIEW

A full-stack lodge management PWA (Progressive Web App) with two portals:
1. **Staff App** — 5-tab native-style mobile app for daily operations
2. **Guest Portal** — Web-based booking, deposit payment, pre-arrival form, and social media feed

The app opens with an **Instagram-style media timeline** (images/videos/GIFs) that guests and visitors see first. Users can scroll, like, share via WhatsApp, and join/RSVP events directly from the feed.

**Tech stack recommendation:** React (Vite) + Tailwind CSS + Supabase (auth + database + storage) + React Router. All in a single repo.

---

## PHASE 0 — PROJECT SCAFFOLDING

### Step 0.1 — Initialise the project
```bash
npm create vite@latest musasa-hills -- --template react
cd musasa-hills
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install react-router-dom @supabase/supabase-js
npm install framer-motion lucide-react react-hot-toast
npm install @tanstack/react-query
```

### Step 0.2 — Folder structure
Create this exact structure before writing any component:
```
src/
  assets/           # logo, placeholder images
  components/
    feed/           # Timeline / social feed components
    shell/          # App shell, nav, header
    rooms/          # Room cards, status badges
    bookings/       # Reservation forms, calendar
    revenue/        # Rate sliders, projections
    stock/          # Stocktake, shopping list
    transit/        # Dispatch, trip log
    guest/          # Guest profiles, pre-arrival
    staff/          # Staff accounts, schedules
    finance/        # Invoices, receipts, Z-report
    gallery/        # Photo/video gallery
    settings/       # Admin settings panels
    shared/         # Buttons, inputs, badges, cards, modals
  hooks/            # useAuth, useRooms, useBookings, etc.
  lib/
    supabase.js     # Supabase client
    constants.js    # Zone prices, room types, role defs
  pages/
    Feed.jsx        # PUBLIC — Instagram-style timeline (app entry point)
    Login.jsx       # Staff PIN login
    Rooms.jsx       # Tab 1
    Bookings.jsx    # Tab 2
    Revenue.jsx     # Tab 3
    Stock.jsx       # Tab 4
    Transit.jsx     # Tab 5
    Settings.jsx    # Admin only
    GuestPortal.jsx # PUBLIC — deposit + pre-arrival form
    GuestFeedback.jsx # PUBLIC — checkout review
  store/            # Zustand or Context for global state
  App.jsx
  main.jsx
```

### Step 0.3 — Design tokens (tailwind.config.js)
Define these custom colors and extend Tailwind — do not use default Tailwind color names in components:
```js
colors: {
  lodge: {
    earth: '#2C1810',       // deep brown — primary brand
    stone: '#8B7355',       // mid brown
    sage: '#7C9A6B',        // nature green
    cream: '#F5F0E8',       // warm off-white background
    sand: '#E8DCC8',        // card backgrounds
    rust: '#C4622D',        // accent / CTA
    sky: '#4A7FA5',         // info blue
    charcoal: '#1C2025',    // text primary
    mist: '#9BA8B5',        // text secondary
    danger: '#DC2626',
    warning: '#D97706',
    success: '#16A34A',
  }
}
```
Also add custom font: import **Playfair Display** (headings) + **DM Sans** (body) from Google Fonts in index.html.

---

## PHASE 1 — DATABASE SCHEMA (Supabase)

### Step 1.1 — Run these SQL migrations in Supabase in order

**Table: rooms**
```sql
create table rooms (
  id serial primary key,
  name text not null,              -- "Acacia Suite"
  type text not null,              -- "Luxury Double"
  status text default 'clean',     -- clean | dirty | occupied | maintenance
  base_photo_url text,
  base_rate numeric default 120,
  floor_rate numeric default 75,
  health_score int default 100,
  deep_clean_count int default 0,  -- bookings since last deep clean
  last_deep_clean date,
  created_at timestamptz default now()
);
```

**Table: guests**
```sql
create table guests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text,
  email text,
  origin_city text,
  passport_number text,
  profile_photo_url text,
  dietary text,
  special_requests text,
  violation_flag boolean default false,
  violation_notes text,
  blacklisted boolean default false,
  created_at timestamptz default now()
);
```

**Table: bookings**
```sql
create table bookings (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid references guests(id),
  room_id int references rooms(id),
  check_in date not null,
  check_out date not null,
  status text default 'pending',   -- pending | confirmed | checked_in | checked_out | cancelled | no_show
  nightly_rate numeric,
  total_amount numeric,
  deposit_paid numeric default 0,
  deposit_paid_at timestamptz,
  is_group boolean default false,
  group_name text,
  event_type text,                  -- wedding | corporate | null
  adults_policy_accepted boolean default false,
  visitor_count int default 0,
  arrival_eta text,
  flight_number text,
  source text default 'direct',    -- direct | online | ota
  notes text,
  created_at timestamptz default now()
);
```

**Table: tab_charges**
```sql
create table tab_charges (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references bookings(id),
  category text,       -- accommodation | transport | housekeeping | bar | activity | other
  description text,
  amount numeric,
  posted_by text,
  created_at timestamptz default now()
);
```

**Table: staff**
```sql
create table staff (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,    -- admin | cleaner | driver | kitchen
  pin_hash text,
  is_active boolean default true,
  created_at timestamptz default now()
);
```

**Table: maintenance_tickets**
```sql
create table maintenance_tickets (
  id uuid primary key default gen_random_uuid(),
  room_id int references rooms(id),
  description text,
  severity text default 'low',    -- low | critical
  status text default 'open',     -- open | in_progress | resolved
  photo_urls text[],
  assigned_to uuid references staff(id),
  logged_by uuid references staff(id),
  resolved_at timestamptz,
  created_at timestamptz default now()
);
```

**Table: housekeeping_tasks**
```sql
create table housekeeping_tasks (
  id uuid primary key default gen_random_uuid(),
  room_id int references rooms(id),
  task_type text,     -- express_refresh | full_clean | linen_swap | deep_clean
  assigned_to uuid references staff(id),
  completed boolean default false,
  completed_at timestamptz,
  checklist jsonb,    -- array of { label, done }
  notes text,
  synced_offline boolean default false,
  created_at timestamptz default now()
);
```

**Table: stock_items**
```sql
create table stock_items (
  id serial primary key,
  name text not null,
  category text,     -- bar | kitchen | ops | linen
  par_level int,
  current_count int default 0,
  last_counted_at timestamptz,
  unit text
);
```

**Table: stock_audits**
```sql
create table stock_audits (
  id uuid primary key default gen_random_uuid(),
  item_id int references stock_items(id),
  counted_quantity int,
  deficit int,
  audited_by uuid references staff(id),
  audit_date date default current_date
);
```

**Table: transit_trips**
```sql
create table transit_trips (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references bookings(id),
  driver_id uuid references staff(id),
  zone int,           -- 1 | 2 | 3
  zone_fare numeric,
  destination text,
  status text default 'pending',   -- pending | en_route | complete
  dispatched_at timestamptz,
  completed_at timestamptz
);
```

**Table: gate_log**
```sql
create table gate_log (
  id uuid primary key default gen_random_uuid(),
  visitor_name text,
  vehicle_reg text,
  entry_time timestamptz default now(),
  exit_time timestamptz,
  cleared_by uuid references staff(id),
  status text default 'on_site'
);
```

**Table: feed_posts**
```sql
create table feed_posts (
  id uuid primary key default gen_random_uuid(),
  media_url text not null,
  media_type text default 'image',   -- image | video | gif
  caption text,
  category text,                     -- lodge | rooms | activities | events
  event_id uuid,                     -- links to bookings/events if joinable
  is_joinable boolean default false,
  join_label text,                   -- "Book This Tour", "Join This Event"
  likes_count int default 0,
  posted_by uuid references staff(id),
  is_active boolean default true,
  created_at timestamptz default now()
);
```

**Table: feed_likes**
```sql
create table feed_likes (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references feed_posts(id),
  session_id text,   -- anonymous like via localStorage session ID
  created_at timestamptz default now(),
  unique(post_id, session_id)
);
```

**Table: gallery_images**
```sql
create table gallery_images (
  id uuid primary key default gen_random_uuid(),
  category text,     -- lodge | rooms | activities | events
  room_id int references rooms(id),
  url text not null,
  caption text,
  show_in_slideshow boolean default false,
  sort_order int default 0,
  uploaded_by uuid references staff(id),
  created_at timestamptz default now()
);
```

**Table: price_rules**
```sql
create table price_rules (
  id serial primary key,
  rule_type text,    -- occupancy | seasonal | last_minute | weekend
  condition_value numeric,
  multiplier numeric,
  label text,
  is_active boolean default true
);
```

**Table: loyalty_points**
```sql
create table loyalty_points (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid references guests(id),
  booking_id uuid references bookings(id),
  points int,
  type text,    -- earn | redeem
  note text,
  created_at timestamptz default now()
);
```

**Table: notifications_log**
```sql
create table notifications_log (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid references guests(id),
  type text,
  message text,
  channel text default 'whatsapp',
  status text default 'sent',   -- sent | failed | pending
  created_at timestamptz default now()
);
```

**Table: audit_trail**
```sql
create table audit_trail (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid references staff(id),
  action text,
  entity text,
  entity_id text,
  metadata jsonb,
  created_at timestamptz default now()
);
```

**Table: staff_shifts**
```sql
create table staff_shifts (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid references staff(id),
  shift_date date,
  start_time text,
  end_time text,
  assigned_rooms int[],
  status text default 'scheduled',   -- scheduled | completed | swapped
  swap_request_with uuid references staff(id),
  swap_approved boolean
);
```

**Table: local_recommendations**
```sql
create table local_recommendations (
  id serial primary key,
  name text,
  category text,    -- restaurant | tour | transport
  distance_km numeric,
  price_range text,
  commission_percent numeric,
  transport_zones jsonb,   -- {zone1: 20, zone2: 35, zone3: 60}
  is_active boolean default true
);
```

**Table: spare_parts**
```sql
create table spare_parts (
  id serial primary key,
  name text,
  category text,
  stock_count int default 0,
  reorder_at int,
  linked_ticket_id uuid
);
```

**Table: linen_inventory**
```sql
create table linen_inventory (
  id serial primary key,
  room_id int references rooms(id),
  item_name text,
  quantity int,
  wash_count int default 0,
  replace_at_washes int default 50
);
```

**Table: lost_and_found**
```sql
create table lost_and_found (
  id uuid primary key default gen_random_uuid(),
  description text,
  room_id int references rooms(id),
  found_by uuid references staff(id),
  found_at timestamptz default now(),
  claimed boolean default false,
  claimed_at timestamptz
);
```

**Table: tax_config**
```sql
create table tax_config (
  id serial primary key,
  name text,        -- VAT | tourism_levy | service_charge
  rate numeric,
  applies_to text   -- accommodation | fb | all
);
```

**Table: utility_log**
```sql
create table utility_log (
  id uuid primary key default gen_random_uuid(),
  generator_fuel_percent numeric,
  generator_run_hours numeric,
  water_storage_litres numeric,
  logged_by uuid references staff(id),
  logged_at timestamptz default now()
);
```

### Step 1.2 — Seed data
Insert seed rows for:
- 6 rooms (Room 1–6 with names, Luxury Double type, $120 base rate)
- 3 staff members (Admin: Thabo, Cleaner: Grace, Driver: Samuel)
- 10 stock items across bar/kitchen/ops/linen with par levels
- 3 tax_config rows (VAT 15%, tourism levy 2%, service charge 10%)
- 5 zone prices in local_recommendations
- 3 linen items per room (bath sheets, duvet cover, pillow slips)
- 5 feed_posts with placeholder images from Unsplash (lodge/nature themed)

### Step 1.3 — Supabase Row Level Security (RLS)
- `feed_posts`, `feed_likes`, `gallery_images` — SELECT is public (no auth required)
- `bookings`, `tab_charges`, `guests` — SELECT/INSERT/UPDATE requires authenticated staff
- `staff` — SELECT/UPDATE requires admin role only
- `audit_trail` — INSERT for all authenticated, SELECT admin only

---

## PHASE 2 — SHARED INFRASTRUCTURE

### Step 2.1 — Supabase client (src/lib/supabase.js)
```js
import { createClient } from '@supabase/supabase-js'
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)
```
Create `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

### Step 2.2 — Auth context (src/store/AuthContext.jsx)
- Store current staff member object (id, name, role)
- `login(pin)` — hashes PIN, queries staff table, sets session in localStorage
- `logout()` — clears session
- `hasRole(role)` — helper to check permissions
- Expose `currentStaff` throughout app via context

### Step 2.3 — Constants (src/lib/constants.js)
```js
export const ROOM_STATUS = { CLEAN: 'clean', DIRTY: 'dirty', OCCUPIED: 'occupied', MAINTENANCE: 'maintenance' }
export const BOOKING_STATUS = { PENDING: 'pending', CONFIRMED: 'confirmed', CHECKED_IN: 'checked_in', CHECKED_OUT: 'checked_out', CANCELLED: 'cancelled', NO_SHOW: 'no_show' }
export const ZONES = { 1: { label: 'Local / Airport', fare: 20 }, 2: { label: 'Town Centre', fare: 35 }, 3: { label: 'Safari / Custom', fare: 60 } }
export const TAB_CATEGORIES = ['accommodation', 'transport', 'housekeeping', 'bar', 'activity', 'other']
export const MAX_VISITORS = 4
export const DEEP_CLEAN_TRIGGER = 5  // bookings before deep clean required
export const DEPOSIT_PERCENT = 0.5
export const CANCELLATION_FEE_PERCENT = 0.15
export const FLOOR_RATE = 75
```

### Step 2.4 — Shared UI components (src/components/shared/)
Build these generic components **first** — all other components use them:

- `Button.jsx` — variants: primary, secondary, danger, warning, success, ghost
- `Badge.jsx` — status colors matching ROOM_STATUS and BOOKING_STATUS
- `Card.jsx` — white card with border, optional header slot
- `Modal.jsx` — full-screen overlay with slide-up animation (Framer Motion)
- `BottomDrawer.jsx` — bottom sheet picker with handle bar and overlay dimming
- `TextInput.jsx` — lodge-styled input with label, error state
- `Counter.jsx` — minus/value/plus row for participant counts
- `Checkbox.jsx` — custom lodge-styled checkbox
- `AlertBox.jsx` — info/warning/error/success variants
- `StatusDot.jsx` — green/amber/red sync indicator dot
- `TabBar.jsx` — 5-tab bottom navigation, highlights active tab
- `RoomStatusBadge.jsx` — colour-coded room status pill
- `LoadingSpinner.jsx` — lodge-themed loading state
- `EmptyState.jsx` — icon + message for empty lists

---

## PHASE 3 — SOCIAL FEED (Entry Point)

> This is the FIRST thing users see. Build it with care. It should feel like Instagram or TikTok for a luxury lodge.

### Step 3.1 — Feed page layout (src/pages/Feed.jsx)
- Full viewport height, dark overlay aesthetic (`bg-lodge-charcoal`)
- Vertical scroll snap — each post snaps to full screen on mobile
- Header: lodge logo + "MUSASA HILLS" wordmark top-left, "BOOK A STAY" CTA top-right
- On desktop: centered column, max-width 480px, rest of screen blurred lodge background

### Step 3.2 — FeedPost component (src/components/feed/FeedPost.jsx)
Each post card contains:
- **Media layer** — full-bleed image (object-cover), HTML5 video (autoplay muted loop), or GIF. Images lazy-load with a blur-up placeholder.
- **Gradient overlay** — bottom 40% fades to black for text readability
- **Caption** — lodge name tag + post caption in white text, bottom-left
- **Category pill** — e.g. "ACTIVITIES" in top-right corner
- **Action sidebar** (right side, stacked vertically, Instagram Reels style):
  - ❤️ **Like button** — tap to toggle. Optimistic UI update. Persist to `feed_likes` table using anonymous session ID stored in localStorage. Show like count.
  - 📤 **Share button** — opens native share sheet on mobile, falls back to a modal with a pre-filled WhatsApp deep link: `https://wa.me/?text=Check+out+Musasa+Hills+Lodge+🏔+[post caption]+[lodge URL]`
  - 🎟️ **Join / Invite button** — only renders if `post.is_joinable === true`. Label comes from `post.join_label` (e.g. "Book Tour", "RSVP Event"). Tapping navigates to Guest Portal with pre-filled event/activity context.

### Step 3.3 — Feed data hook (src/hooks/useFeed.js)
```js
// Fetches active feed_posts ordered by created_at desc
// Joins with feed_likes count
// Caches with React Query (staleTime: 30s)
```

### Step 3.4 — Like handler
```js
// On like:
// 1. Get/create sessionId from localStorage ('mhl_session_id' = uuid())
// 2. Optimistically increment local count
// 3. Upsert to feed_likes (post_id, session_id) — ON CONFLICT DO NOTHING for toggle
// 4. On unlike: delete from feed_likes where post_id = x and session_id = y
```

### Step 3.5 — Feed navigation
- Scrolling down loads more posts (infinite scroll, 10 per page)
- Tap the post image → opens fullscreen lightbox with swipe navigation
- Pinch to zoom on images
- Videos autoplay when >50% visible (IntersectionObserver)

### Step 3.6 — Feed → Staff App transition
- Bottom of feed: "STAFF LOGIN →" subtle link
- OR: if URL is `/staff`, skip feed and go directly to staff login

---

## PHASE 4 — STAFF APP SHELL

### Step 4.1 — Login screen (src/pages/Login.jsx)
- Lodge logo centred, full-screen cream background
- Role picker: Admin / Housekeeping / Driver (tap card to select)
- 4-digit PIN pad (custom numpad grid, not native keyboard)
- On submit: hash PIN (SHA-256 via Web Crypto API), query staff table
- On success: set auth context, redirect to `/rooms`
- On fail: shake animation on PIN dots, "Incorrect PIN" message

### Step 4.2 — App shell with bottom nav (src/components/shell/AppShell.jsx)
- Fixed header (50px) with lodge wordmark + sync status dot + role badge
- Scrollable content area
- Fixed 65px bottom TabBar with 5 tabs: Rooms | Book | Revenue | Stock | Transit
- Admin gets 6th settings gear icon in header top-right
- All tabs show role-appropriate content (driver sees only Transit, cleaner sees only Rooms/housekeeping view)

### Step 4.3 — Offline detection
- Listen to `window.addEventListener('online'/'offline')`
- When offline: header turns amber (`bg-lodge-warning/20`), shows "📡 OFFLINE · N QUEUED"
- Queue writes to localStorage (`mhl_offline_queue`) as JSON array
- When back online: process queue sequentially, update header to green

---

## PHASE 5 — TAB 1: ROOMS

### Step 5.1 — Room list (src/pages/Rooms.jsx)
Render a card per room showing:
- Room name + type
- Status badge (CLEAN / DIRTY / OCCUPIED / MAINTENANCE)
- If occupied: guest name, open tab amount, "View tab" + "Billing" buttons
- If vacant: "+ Walk-in / assign booking" primary button
- If maintenance: issue summary, "View ticket" button
- Sort: maintenance first, dirty second, clean vacant last

### Step 5.2 — Guest tab ledger (src/components/rooms/GuestTabLedger.jsx)
Modal/drawer triggered by "View tab":
- List all tab_charges for this booking, grouped by category
- Running total at bottom
- "Quick charge" form: category dropdown + amount input + "Post charge to tab" button
- "Clear / Mark paid" danger button → triggers checkout flow

### Step 5.3 — Checkout flow (src/components/rooms/CheckoutFlow.jsx)
Multi-step modal:
1. Show final itemised statement with totals
2. Payment method dropdown (card / cash / mobile money / transfer)
3. On confirm: mark booking as `checked_out`, set room status to `dirty`, log audit trail entry, generate receipt
4. Offer to share receipt via WhatsApp or export as PDF (use `window.print()` with print-only CSS)

### Step 5.4 — Housekeeping dashboard view
When logged in as Cleaner role:
- Shows only rooms assigned to this cleaner today
- Each room has checklist (from housekeeping_tasks table)
- Tick items → updates checklist JSONB field
- "Mark complete" button → sets task completed, updates room status to 'clean'
- Offline mode: saves to localStorage queue

### Step 5.5 — Maintenance ticket logger (src/components/rooms/MaintenanceLogger.jsx)
Bottom drawer form:
- Room selector
- Severity radio: Low / Critical
- Description textarea
- Photo upload (up to 3 images) — upload to Supabase Storage, store URLs in ticket
- Assign to staff member dropdown
- On submit: insert maintenance_tickets row, if Critical → set room status to 'maintenance', log audit trail

### Step 5.6 — Deep clean alert
- On page load, query rooms where `deep_clean_count >= 5`
- Show a banner alert for each affected room
- "Schedule deep clean" button → creates a housekeeping_task of type `deep_clean`
- Resets `deep_clean_count` to 0 on task completion

### Step 5.7 — Room move modal (src/components/rooms/RoomMoveModal.jsx)
- Select target room from available rooms
- Show price difference per night, new total
- Confirm → update booking room_id, recalculate charges, log audit

### Step 5.8 — No-show processor
- Button on bookings past check-in date with status `confirmed` (not yet `checked_in`)
- Shows deposit amount, "mark no-show & retain deposit" checkbox
- Confirm → set booking status to `no_show`, room back to clean, log audit

---

## PHASE 6 — TAB 2: BOOKINGS

### Step 6.1 — Timeline view (src/pages/Bookings.jsx)
- Horizontal grid: rows = rooms, columns = days (7-day window)
- Each booking renders as a coloured bar spanning its dates
- Colour coding: blue = occupied, amber = maintenance, purple = event/wedding
- Tap a bar → booking detail drawer
- "← May 23 →" day navigator
- "+ New reservation" button floating bottom-right

### Step 6.2 — New reservation form (src/components/bookings/ReservationForm.jsx)
Fields:
- Guest name (text) — autocomplete from guests table
- Room selector (dropdown)
- Check-in / Check-out date pickers
- External visitor counter (0–4, max enforced in JS)
- Adults-only policy checkbox (required before submit can activate)
- Auto-calculated pricing section: nightly rate × nights, package discount applied
- If date range ≥ 3 nights: show 10% discount; ≥ 7 days: 15%; ≥ 14: 20%; ≥ 28: 30%
- Validation: guest name required, check-out > check-in, policy checkbox required
- On submit: insert booking, set room status to `occupied`, log audit trail
- Show "Lock & broadcast" → triggers WhatsApp notification to guest if phone provided

### Step 6.3 — Online bookings queue (src/components/bookings/OnlineQueue.jsx)
- Tabs: "Pending deposit" | "Confirmed"
- Each pending booking shows: guest, room, dates, deposit amount, payment status
- "Force manual override as paid" button
- "Purge record" for expired links (>48h)

### Step 6.4 — Cancellation engine
- Triggered from booking detail
- Calculate days until check-in
- Apply rules: >60 days = full refund minus $25; 30-59 = forfeit deposit; 14-29 = forfeit 75%; <14 = forfeit 100%
- Show breakdown clearly with amounts
- Confirm → update booking status, record refund/forfeiture, log audit

### Step 6.5 — Policy rejection (check-in refusal)
- Triggered from room screen when check-in has policy violation
- Checkbox: "arrived with child" / "arrived with pet"
- Options: forfeit deposit checkbox, log violation checkbox
- Confirm → update booking, add violation to guest record, free room

### Step 6.6 — Visitor capacity check
- Every time visitor_count changes on booking, validate: current total on-premises + addition ≤ MAX_VISITORS (4)
- Block submit with error screen if exceeded

### Step 6.7 — Wedding / event block (src/components/bookings/EventBlock.jsx)
Special booking type:
- Toggle "Full property buyout"
- Suspend visitor cap (replace with event_max field)
- Calculate: venue hire + room nights + F&B package
- Generate event invoice
- 50% deposit required upfront

### Step 6.8 — Group booking + folios
- When `is_group = true`: show per-guest sub-folio section
- Each guest in group gets individual tab
- "Assign charges to group master" button to consolidate

### Step 6.9 — Waitlist manager (src/components/bookings/Waitlist.jsx)
- List guests on waitlist with their desired dates
- "Notify on availability" button → when a room is freed matching dates, send WhatsApp notification
- Priority queue (position #1, #2, etc.)

### Step 6.10 — Public booking calendar (guest-facing)
Accessible at `/calendar` route (no auth required):
- Month grid view with colour-coded days: available (green), partial (yellow), booked (red)
- Guest can select dates → redirected to Guest Portal with dates pre-filled

---

## PHASE 7 — TAB 3: REVENUE

### Step 7.1 — Rate controls (src/pages/Revenue.jsx)
- Base rate slider ($75 to $300, floor enforcement at $75)
- Floor price guardrail: if input < 75, reset to 75 with error animation
- Package discount sliders: 3-day (10%), 7-day (15%), 14-day (20%), 28-day (30%)
- Housekeeping prices: Full turn-down ($30), Express refresh ($15), Linen swap ($10)
- "Commit & push" → updates rooms table base_rate, logs audit trail

### Step 7.2 — Revenue projections dashboard
KPI cards:
- Total predictive yield (next 30 days)
- Guaranteed (confirmed bookings) vs Projected (expected fill)
- Revenue split: accommodation / F&B / transit / housekeeping upsells
- "Run midnight audit" button

### Step 7.3 — Night audit / Z-report
- Triggered manually or auto at midnight (use setInterval check)
- Summarises today's revenue by category
- Locks all transactions for the day (sets a day_locked flag on transactions)
- Creates a backup entry in audit_trail
- Exports Z-report as printable HTML

### Step 7.4 — Dynamic pricing rules
- Rule engine table: occupancy-based, seasonal, last-minute, weekend
- Admin can add/edit/delete rules
- "Save & simulate" → shows projected rate changes across next 7 days

### Step 7.5 — Revenue KPI dashboard
- RevPAR, ADR, Occupancy % with month-over-month comparison badges
- Channel breakdown: direct / online / OTA / events
- Projected month-end revenue

### Step 7.6 — Per-room P&L
- Drill into any room: monthly revenue, YTD, operating costs, net margin
- Budget vs actual slider
- Lifecycle score (health_score, last renovation, maintenance count)

---

## PHASE 8 — TAB 4: STOCK

### Step 8.1 — Stock entry / Sunday stocktake (src/pages/Stock.jsx)
- Default view: "No audit yet" empty state if no audit today
- "+ Begin Sunday count" button starts audit mode
- For each stock item: show name, category, expected ledger count, counter (−/value/+)
- Deficit shown in red when counted < par
- "Save audit" → insert stock_audits rows

### Step 8.2 — Purchasing matrix (auto shopping list)
- Generated after each audit
- Lists all items with deficit, shows order target (par - counted + buffer)
- Checkboxes to mark items as ordered
- "Export to local disk" → generates text file via Blob download

### Step 8.3 — Wedding BEO run sheet
- Special stock view for event days
- Time-blocked checklist: housekeeping tasks, vendor access, kitchen dispatch
- Saved progress persists per event

### Step 8.4 — Recipe costing calculator
- Dropdown to select dish
- Ingredient list with per-unit cost
- Auto-calculates total cost, menu price input, margin display
- Margin health: green (>70%), yellow (50-70%), red (<50%)

### Step 8.5 — Daily meal count
- Pulled from occupied bookings + dietary preferences
- Breakfast / lunch / dinner counts
- Dietary flags: vegetarian, allergies, pre-orders pending
- Check-in/out impacts (who won't be there for which meal)

### Step 8.6 — Supplier management
- List of suppliers with lead times, last order date
- "Order now" → links to WhatsApp with pre-filled supplier order message

### Step 8.7 — Spare parts tracker
- List with stock count, reorder threshold
- Red "Order now" button when count = 0
- Yellow "Low stock" when count ≤ reorder_at
- Linked maintenance tickets

---

## PHASE 9 — TAB 5: TRANSIT

### Step 9.1 — Dispatch panel (src/pages/Transit.jsx)
Dispatch form:
- Zone selector (bottom drawer with 3 options + prices)
- Room/booking selector (who is being transported)
- Driver selector
- Visitor radar widget: shows current head count vs MAX_VISITORS
- "Launch vehicle & post fare" → creates transit_trip, posts fare to guest tab

### Step 9.2 — Trip log
- List of today's trips with status: PENDING / EN ROUTE / DONE
- Driver can tap "Mark as complete" on their assigned trips

### Step 9.3 — Gate access log
- Log visitor entries and exits
- Vehicle registration, visitor name/purpose, cleared by whom
- Status: CLEARED / ON-SITE
- "+ Log new visitor entry" button

### Step 9.4 — Driver role filtered view
- When logged in as Driver: only see My Trips tab
- Financial data (fares) hidden
- Simple complete/pending status only
- Minimal nav: just My Trips + Sign Out

---

## PHASE 10 — SETTINGS (Admin only)

### Step 10.1 — Settings hub (src/pages/Settings.jsx)
Only accessible when `currentStaff.role === 'admin'`. Sections:
- Property (room config editor)
- Staff & access (accounts, roles, permissions matrix)
- Notifications (WhatsApp config, notification log)
- System (backup manager, audit trail, app version)

### Step 10.2 — Room config editor
- Edit display name, room type, base photo per room
- Changes saved to rooms table
- Photo upload to Supabase Storage

### Step 10.3 — Staff accounts manager
- List all staff with role badges
- "+ Add staff member" form (name, role, PIN)
- Edit / Remove buttons
- Last admin cannot be removed

### Step 10.4 — WhatsApp notification config
- API key field, sender number
- Toggle list for auto-trigger events
- "Save & test connection" → sends a test message to the admin's number

### Step 10.5 — Notification log
- Paginated list of all sent notifications
- Status: SENT / FAILED
- "Retry send" for failed ones

### Step 10.6 — Audit trail viewer
- Paginated table: action, staff name, timestamp, device
- Filter by staff member or action type
- "Export logs (CSV)" via Blob download

### Step 10.7 — Database backup manager
- List of recent backups (fetched from Supabase Storage bucket 'backups')
- "Run manual backup" → exports full DB data as JSON, uploads to storage
- "Restore" → confirmation modal warning, then applies backup
- Delete corrupt files

### Step 10.8 — Tax configuration
- Input fields for VAT %, tourism levy %, service charge %
- Toggle: which categories each tax applies to
- All booking totals recalculate based on these settings

### Step 10.9 — Dynamic pricing rules editor
- Table of active rules with multipliers
- "+ Add custom date rule" for events / holidays
- "Save & simulate" button

---

## PHASE 11 — GUEST PORTAL (Public)

### Step 11.1 — Deposit portal (src/pages/GuestPortal.jsx)
Accessed via secure link: `/guest/pay?booking_id=xxx&token=yyy`
- Validate token (stored in booking, expires 48h after check-out date)
- Show: reservation summary, financial breakdown, required deposit amount (50%)
- Policy acknowledgment checkbox (required)
- Payment buttons: "Pay with Card (DPO)" (link to DPO payment URL) + "Mobile Money (EcoCash/ZIPIT)"
- On payment confirmed webhook: update booking deposit_paid, send WhatsApp confirmation

### Step 11.2 — Pre-arrival form
Accessed via secure link: `/guest/arrival?booking_id=xxx`
- Sent 48h before check-in
- Shows guest name, room, arrival date
- Fields: dietary restrictions (textarea), ETA (time dropdown), special requests
- Profile photo upload
- Map directions button (Google Maps deep link with lodge GPS coordinates)
- Submit → updates booking record, notifies staff

### Step 11.3 — Guest questionnaire (extended profile)
- Full name, email, phone, origin city/country, passport number, flight/bus number
- All stored in guests table
- "Save & continue" progression

### Step 11.4 — Exit feedback form
Accessed via `/guest/feedback?booking_id=xxx`
- 5-star rating (tap stars)
- Textarea for comments
- Submit → store feedback; if 4-5★ show prompt to leave Google/TripAdvisor review; if 1-3★ route privately to management

### Step 11.5 — Public booking calendar
At `/book`:
- Month calendar with availability colours
- Tap available dates → fills in check-in/check-out
- Room type selector
- Guest details form
- Submit → creates pending booking, generates secure payment link, sends to guest via WhatsApp

---

## PHASE 12 — GALLERY MODULE

### Step 12.1 — Guest gallery (public, at `/gallery`)
- Tab bar: Lodge | Rooms | Activities | Events
- 3-column grid of thumbnails
- Tap → fullscreen lightbox with swipe navigation
- "View all N photos" pagination

### Step 12.2 — Room gallery integration
- On booking confirmation page: mini 4-photo strip of the booked room
- "View full room gallery" link

### Step 12.3 — Staff media manager (admin only, in Settings)
- Category-grouped list with photo counts
- "+ Upload new images" (multi-file uploader to Supabase Storage)
- Per-image: caption editor, "show in lobby slideshow" toggle, delete button
- Drag-to-reorder (update sort_order)
- Bulk upload via ZIP (client-side unzip with JSZip, then upload each)

---

## PHASE 13 — ADVANCED FEATURES (implement after core is working)

### Step 13.1 — Guest loyalty program
- Points earned per dollar spent (configurable in Settings)
- Tier badges: Bronze / Silver / Gold
- Points ledger per guest
- Redemption at checkout: slider to select points, discount applied to total
- Staff can manually adjust points

### Step 13.2 — Staff scheduling
- Weekly roster view: Monday–Sunday grid per staff member
- Assign rooms to cleaners per day
- Shift swap request + manager approval flow
- Time-off request form

### Step 13.3 — Linen wear tracking
- Per-room linen inventory with wash cycle counter
- Increment wash_count on each housekeeping task completion
- Show warning badge when approaching `replace_at_washes`
- "Log replacement" → resets counter, logs to audit trail

### Step 13.4 — Lost & found register
- Log item: description, room, found by, date
- "Mark claimed" to resolve
- Shows open items count badge in housekeeping section

### Step 13.5 — Staff notice board
- Simple announcement feed (staff only)
- Post: title, body, urgency tag (urgent / info)
- "Acknowledge" button
- Unread count badge in header

### Step 13.6 — Bulk WhatsApp messaging
- Recipient filter: all in-house guests / upcoming arrivals / all guests
- Message composer with template picker
- "Schedule for later" option
- Send → iterates through guests, opens WhatsApp link (or uses API if configured)

### Step 13.7 — Deposit & cancellation policy engine
- Config in Settings: percentages per time bracket
- Auto-calculates on cancellation screen
- Visual timeline showing forfeiture zones

### Step 13.8 — Local recommendations
- Admin can add/edit restaurants, tours, transport
- Guest-facing view on the Feed and Guest Portal
- "Get directions" → Google Maps deep link
- "Book" → WhatsApp or external booking link

### Step 13.9 — Multi-deposit / payment plan
- For events: split total into multiple installments
- Each installment has a due date and amount
- Track paid vs outstanding per installment

### Step 13.10 — OTA channel manager placeholder
- Settings section for API key entry (Booking.com, Expedia)
- "Test connection" button
- Manual sync toggle
- (Actual API integration is a future feature — UI only in this phase)

### Step 13.11 — Accounting export
- Settings: export journal entries for a month as CSV (QuickBooks format)
- Each tab_charge maps to a journal entry with date, category, amount, guest

---

## PHASE 14 — PWA & OFFLINE

### Step 14.1 — Service worker (Vite PWA plugin)
```bash
npm install -D vite-plugin-pwa
```
Configure in vite.config.js:
- Cache all static assets
- Network-first strategy for API calls
- Fallback offline page

### Step 14.2 — Offline queue processing (src/lib/offlineQueue.js)
```js
// Queue structure in localStorage:
// mhl_offline_queue: [{ action, table, data, timestamp }]
// On reconnect: process each item in order
// Conflict detection: if server has newer data, show ConflictResolution modal
```

### Step 14.3 — Conflict resolution modal
- Shows two versions of conflicting data (Option A from device, Option B from server)
- User picks which to keep
- "Manual override" option to edit directly

### Step 14.4 — Install prompt
- Show custom install banner on mobile after 30 seconds
- "Add to home screen" button

---

## PHASE 15 — EDGE CASES & ERROR STATES

For every form and data-driven screen, implement these states:

| State | What to show |
|-------|-------------|
| Loading | `LoadingSpinner` centred, subtle fade |
| Empty | `EmptyState` with context-appropriate icon and CTA |
| Error | `AlertBox` with error type and retry button |
| Offline | Amber header banner + toast notification |
| Session expired | Full-screen modal: "Session Expired · Re-authenticate" |
| Printer not found | Alert with "Save as PDF" + "Send via WhatsApp" fallbacks |
| Low storage | Warning when `navigator.storage.estimate()` > 90% usage |
| Floor price violation | Shake animation on input, reset to floor value |
| Visitor cap exceeded | Block action, show capacity error screen |
| Policy violation | Rejection flow with legal language |
| No-show | Timestamped enforcement with deposit retention confirmation |
| Data conflict | Side-by-side resolution modal |

---

## PHASE 16 — TESTING CHECKLIST

Before marking the app complete, verify:

- [ ] Feed loads and infinite scrolls on mobile
- [ ] Like button persists across page refresh (uses session ID)
- [ ] WhatsApp share link opens WhatsApp with correct pre-filled message
- [ ] Join button navigates to guest portal with correct context
- [ ] Staff login with correct PIN succeeds, wrong PIN shows error
- [ ] Driver can only see Transit tab
- [ ] Cleaner can only see their assigned rooms
- [ ] New reservation validates all fields before enabling submit
- [ ] Visitor count cannot exceed 4 (non-event bookings)
- [ ] Adults-only checkbox must be ticked before booking submits
- [ ] Checkout generates a receipt that can be shared via WhatsApp
- [ ] Night audit locks the day and runs without error
- [ ] Rate slider enforces $75 floor
- [ ] Stock audit saves and generates shopping list
- [ ] Offline mode queues changes and syncs on reconnect
- [ ] Guest deposit portal works without staff login
- [ ] Pre-arrival form updates guest record
- [ ] Gallery images upload to Supabase Storage
- [ ] Feed posts can be created from gallery manager
- [ ] All modals close on background tap or escape key
- [ ] App is installable as PWA on Android/iOS

---

## PHASE 17 — DEPLOYMENT

### Step 17.1 — Environment variables
Create `.env.production`:
```
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_LODGE_WHATSAPP=+2637XXXXXXXX
VITE_LODGE_GOOGLE_MAPS_URL=https://maps.google.com/?q=-20.1486,28.5722
VITE_DPO_PAYMENT_URL=https://secure.3gdirectpay.com/...
```

### Step 17.2 — Build and deploy
```bash
npm run build
# Deploy dist/ to Vercel, Netlify, or Cloudflare Pages
# Set all env vars in deployment platform dashboard
```

### Step 17.3 — Custom domain
- Point lodge domain (e.g. `musasahills.co.zw`) to deployment
- Add domain to Supabase allowed URLs

### Step 17.4 — Supabase Storage buckets
Create these buckets (all public read):
- `gallery` — lodge photos
- `guest-docs` — passport/ID uploads (private)
- `maintenance-photos` — ticket evidence
- `backups` — JSON database exports

---

## BUILD ORDER SUMMARY

Follow this sequence to ensure no component depends on something not yet built:

1. Phase 0 — Scaffold + install deps
2. Phase 1 — Database schema + seed data
3. Phase 2 — Shared infrastructure + UI components
4. Phase 3 — Social feed (entry point — visible immediately)
5. Phase 4 — Staff app shell + login
6. Phase 5 — Rooms tab (most critical operational screen)
7. Phase 6 — Bookings tab
8. Phase 11 — Guest portal (needed to test full booking flow)
9. Phase 7 — Revenue tab
10. Phase 8 — Stock tab
11. Phase 9 — Transit tab
12. Phase 10 — Settings
13. Phase 12 — Gallery module
14. Phase 13 — Advanced features (one by one, in order listed)
15. Phase 14 — PWA + offline
16. Phase 15 — Edge cases pass
17. Phase 16 — Test checklist
18. Phase 17 — Deploy

---

*End of build plan. Total estimated screens: 120+. Estimated development time: 6–10 weeks solo, 3–4 weeks with 2 developers.*
