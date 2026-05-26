# Musasa Hills Lodge — Project Folder & Media Storage Guide

> Complete reference for every folder, file, and media bucket in the project.
> Read this before creating any file or upload path in the app.

---

## PART 1 — LOCAL PROJECT STRUCTURE

```
musasa-hills/
│
├── public/                          # Static files served at root URL
│   ├── favicon.ico
│   ├── logo.svg                     # Lodge logo (SVG, used in header + PWA)
│   ├── logo-192.png                 # PWA icon (192×192)
│   ├── logo-512.png                 # PWA icon (512×512)
│   ├── apple-touch-icon.png         # iOS home screen icon (180×180)
│   ├── manifest.json                # PWA manifest
│   ├── offline.html                 # Shown when offline & page not cached
│   └── robots.txt
│
├── src/
│   │
│   ├── assets/                      # Bundled static assets (imported in JS)
│   │   ├── images/
│   │   │   ├── logo-full.png        # Full logo with wordmark
│   │   │   ├── logo-mark.png        # Icon only (no text)
│   │   │   ├── placeholder-room.jpg # Fallback when room photo not set
│   │   │   ├── placeholder-guest.png# Fallback guest avatar (silhouette)
│   │   │   ├── placeholder-staff.png# Fallback staff avatar
│   │   │   ├── hero-lodge.jpg       # Feed/portal hero background
│   │   │   └── map-pin.svg          # Custom map marker icon
│   │   └── fonts/                   # Self-hosted fonts (if not using Google CDN)
│   │       ├── PlayfairDisplay-Regular.woff2
│   │       ├── PlayfairDisplay-Bold.woff2
│   │       ├── DMSans-Regular.woff2
│   │       └── DMSans-Medium.woff2
│   │
│   ├── components/
│   │   │
│   │   ├── shared/                  # Reusable UI primitives used everywhere
│   │   │   ├── Button.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── BottomDrawer.jsx
│   │   │   ├── TextInput.jsx
│   │   │   ├── Textarea.jsx
│   │   │   ├── SelectInput.jsx
│   │   │   ├── Counter.jsx          # −/value/+ row
│   │   │   ├── Checkbox.jsx
│   │   │   ├── AlertBox.jsx         # info/warn/error/success banners
│   │   │   ├── StatusDot.jsx        # green/amber/red sync dot
│   │   │   ├── TabBar.jsx           # 5-tab bottom nav
│   │   │   ├── RoomStatusBadge.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Avatar.jsx           # Circular photo with fallback initials
│   │   │   ├── ImageUploader.jsx    # Drag-drop + camera capture upload widget
│   │   │   ├── VideoPlayer.jsx      # Autoplay muted lodge video player
│   │   │   ├── Lightbox.jsx         # Full-screen image/video viewer
│   │   │   ├── OfflineBanner.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── PrintWrapper.jsx     # Wrapper that shows only on window.print()
│   │   │
│   │   ├── feed/
│   │   │   ├── FeedPost.jsx         # Full-screen post card (image/video/gif)
│   │   │   ├── FeedLikeButton.jsx
│   │   │   ├── FeedShareButton.jsx  # WhatsApp share deep link
│   │   │   ├── FeedJoinButton.jsx   # Conditional invite/RSVP button
│   │   │   ├── FeedCaption.jsx
│   │   │   ├── FeedCategoryPill.jsx
│   │   │   └── FeedInfiniteScroll.jsx
│   │   │
│   │   ├── shell/
│   │   │   ├── AppShell.jsx         # Header + scrollable body + TabBar
│   │   │   ├── AppHeader.jsx        # Lodge wordmark, sync dot, role badge
│   │   │   ├── StaffRoleBadge.jsx
│   │   │   └── SyncStatusIndicator.jsx
│   │   │
│   │   ├── rooms/
│   │   │   ├── RoomCard.jsx
│   │   │   ├── RoomGrid.jsx
│   │   │   ├── GuestTabLedger.jsx
│   │   │   ├── QuickChargeForm.jsx
│   │   │   ├── CheckoutFlow.jsx
│   │   │   ├── MaintenanceLogger.jsx   # Photo upload for damage/issues
│   │   │   ├── MaintenanceTicketCard.jsx
│   │   │   ├── MaintenancePhotoGrid.jsx # Shows uploaded damage photos
│   │   │   ├── HousekeepingChecklist.jsx
│   │   │   ├── DeepCleanAlert.jsx
│   │   │   ├── RoomMoveModal.jsx
│   │   │   ├── NoShowProcessor.jsx
│   │   │   ├── PolicyRejectionForm.jsx
│   │   │   └── LinenWearTracker.jsx
│   │   │
│   │   ├── bookings/
│   │   │   ├── BookingTimeline.jsx  # Horizontal Gantt-style room calendar
│   │   │   ├── ReservationForm.jsx
│   │   │   ├── BookingDetailDrawer.jsx
│   │   │   ├── OnlineQueue.jsx
│   │   │   ├── CancellationEngine.jsx
│   │   │   ├── EventBlock.jsx       # Wedding / corporate full-buyout
│   │   │   ├── GroupFolioManager.jsx
│   │   │   ├── WaitlistManager.jsx
│   │   │   ├── VisitorCapCheck.jsx
│   │   │   └── PublicCalendar.jsx   # Guest-facing availability view
│   │   │
│   │   ├── revenue/
│   │   │   ├── RateSliderPanel.jsx
│   │   │   ├── PackageDiscountSliders.jsx
│   │   │   ├── HousekeepingPrices.jsx
│   │   │   ├── RevenueDashboard.jsx
│   │   │   ├── RevenueKPICards.jsx
│   │   │   ├── NightAuditPanel.jsx
│   │   │   ├── DynamicPricingRules.jsx
│   │   │   ├── PerRoomPnL.jsx
│   │   │   └── ChannelBreakdown.jsx
│   │   │
│   │   ├── stock/
│   │   │   ├── StockAuditForm.jsx
│   │   │   ├── StockItemCounter.jsx
│   │   │   ├── ShoppingList.jsx
│   │   │   ├── BeoRunSheet.jsx
│   │   │   ├── RecipeCostCalculator.jsx
│   │   │   ├── DailyMealCount.jsx
│   │   │   ├── SupplierList.jsx
│   │   │   ├── SparePartsTracker.jsx
│   │   │   └── StockVarianceReport.jsx
│   │   │
│   │   ├── transit/
│   │   │   ├── DispatchPanel.jsx
│   │   │   ├── ZonePicker.jsx       # Bottom drawer zone selector
│   │   │   ├── TripLog.jsx
│   │   │   ├── TripCard.jsx
│   │   │   ├── GateLog.jsx
│   │   │   ├── GateLogEntry.jsx
│   │   │   └── VisitorRadar.jsx     # Head count vs MAX_VISITORS widget
│   │   │
│   │   ├── guest/
│   │   │   ├── GuestDirectory.jsx
│   │   │   ├── GuestCard.jsx
│   │   │   ├── GuestProfile.jsx
│   │   │   ├── GuestAvatar.jsx      # Profile photo with upload + fallback
│   │   │   ├── GuestPhotoUploader.jsx # Camera + file upload for profile pic
│   │   │   ├── GuestDocUploader.jsx   # ID / passport upload
│   │   │   ├── GuestDocViewer.jsx     # Staff view of uploaded docs
│   │   │   ├── PreArrivalViewer.jsx   # Staff reads guest form responses
│   │   │   ├── ViolationFlagForm.jsx
│   │   │   ├── BlacklistManager.jsx
│   │   │   ├── LoyaltyDashboard.jsx
│   │   │   ├── PointsLedger.jsx
│   │   │   └── PointsRedemption.jsx
│   │   │
│   │   ├── staff/
│   │   │   ├── StaffCard.jsx
│   │   │   ├── StaffPhotoUploader.jsx   # Profile photo upload for staff
│   │   │   ├── StaffAccountForm.jsx
│   │   │   ├── ShiftRoster.jsx
│   │   │   ├── ShiftCard.jsx
│   │   │   ├── ShiftSwapRequest.jsx
│   │   │   ├── NoticeBoard.jsx
│   │   │   ├── NoticeCard.jsx
│   │   │   └── BulkMessageComposer.jsx
│   │   │
│   │   ├── finance/
│   │   │   ├── GuestReceipt.jsx       # Printable + WhatsApp shareable
│   │   │   ├── EventInvoice.jsx
│   │   │   ├── ZReport.jsx
│   │   │   ├── MonthlyReport.jsx
│   │   │   ├── PaymentPlanManager.jsx # Multi-installment deposits
│   │   │   ├── TaxConfigPanel.jsx
│   │   │   ├── AccountingExport.jsx
│   │   │   └── BatchInvoiceExport.jsx
│   │   │
│   │   ├── gallery/
│   │   │   ├── GalleryGrid.jsx        # Public 3-col thumbnail grid
│   │   │   ├── GalleryTabs.jsx        # Lodge | Rooms | Activities | Events
│   │   │   ├── GalleryThumb.jsx
│   │   │   ├── GalleryLightbox.jsx    # Full-screen swipe viewer
│   │   │   ├── GalleryUploader.jsx    # Staff multi-image + ZIP upload
│   │   │   ├── GalleryCaptionEditor.jsx
│   │   │   ├── GalleryReorder.jsx     # Drag-to-reorder
│   │   │   ├── FlierCard.jsx          # Event flyer display card
│   │   │   └── FlierUploader.jsx      # Staff upload event flyers
│   │   │
│   │   └── settings/
│   │       ├── SettingsHub.jsx
│   │       ├── RoomConfigEditor.jsx
│   │       ├── StaffAccountsManager.jsx
│   │       ├── RolePermissionsMatrix.jsx
│   │       ├── WhatsAppConfig.jsx
│   │       ├── NotificationLog.jsx
│   │       ├── AuditTrailViewer.jsx
│   │       ├── BackupManager.jsx
│   │       ├── TaxConfig.jsx
│   │       ├── PricingRulesEditor.jsx
│   │       ├── LocalRecommendations.jsx
│   │       └── ChannelManagerConfig.jsx
│   │
│   ├── hooks/                         # Custom React hooks
│   │   ├── useAuth.js                 # currentStaff, login(), logout(), hasRole()
│   │   ├── useRooms.js                # fetch + mutate rooms
│   │   ├── useBookings.js             # fetch + mutate bookings
│   │   ├── useGuests.js               # search + fetch guests
│   │   ├── useFeed.js                 # infinite scroll feed posts + likes
│   │   ├── useGallery.js              # gallery images by category
│   │   ├── useStock.js                # stock items + audits
│   │   ├── useTransit.js              # trips + gate log
│   │   ├── useRevenue.js              # KPIs + projections
│   │   ├── useMaintenance.js          # tickets + photo uploads
│   │   ├── useOfflineQueue.js         # read/write/process offline queue
│   │   ├── useMediaUpload.js          # generic Supabase Storage uploader hook
│   │   ├── usePrint.js                # window.print() with print CSS
│   │   └── useWhatsApp.js             # build + open WhatsApp deep links
│   │
│   ├── lib/
│   │   ├── supabase.js                # Supabase client instance
│   │   ├── constants.js               # Zones, room types, roles, thresholds
│   │   ├── storageHelpers.js          # Upload, delete, get public URL helpers
│   │   ├── pricingEngine.js           # Rate calculation, discount tiers
│   │   ├── cancellationEngine.js      # Refund / forfeit calculator
│   │   ├── auditLogger.js             # Insert to audit_trail table
│   │   ├── whatsapp.js                # WhatsApp deep link builders
│   │   ├── offlineQueue.js            # localStorage queue processor
│   │   ├── cryptoPin.js               # SHA-256 PIN hashing (Web Crypto API)
│   │   ├── dateHelpers.js             # Format dates, night-count calculator
│   │   └── exportHelpers.js           # CSV + JSON Blob download helpers
│   │
│   ├── store/
│   │   ├── AuthContext.jsx            # Staff auth + role context provider
│   │   ├── OfflineContext.jsx         # Online/offline status + queue count
│   │   └── AppContext.jsx             # Global app state (current room, etc.)
│   │
│   ├── pages/
│   │   ├── Feed.jsx                   # PUBLIC — Instagram-style timeline (/)
│   │   ├── Login.jsx                  # /staff/login
│   │   ├── Rooms.jsx                  # /staff/rooms  (Tab 1)
│   │   ├── Bookings.jsx               # /staff/bookings  (Tab 2)
│   │   ├── Revenue.jsx                # /staff/revenue  (Tab 3)
│   │   ├── Stock.jsx                  # /staff/stock  (Tab 4)
│   │   ├── Transit.jsx                # /staff/transit  (Tab 5)
│   │   ├── Settings.jsx               # /staff/settings  (admin only)
│   │   ├── Gallery.jsx                # /gallery  (public)
│   │   ├── BookingCalendar.jsx        # /book  (public)
│   │   ├── GuestPortal.jsx            # /guest/pay?booking_id=&token=
│   │   ├── GuestArrival.jsx           # /guest/arrival?booking_id=
│   │   ├── GuestFeedback.jsx          # /guest/feedback?booking_id=
│   │   └── NotFound.jsx               # 404 fallback
│   │
│   ├── App.jsx                        # Router setup + context providers
│   ├── main.jsx                       # React DOM render entry
│   └── index.css                      # Tailwind directives + global styles
│
├── .env                               # Local dev secrets (never commit)
├── .env.example                       # Template for team onboarding
├── .gitignore                         # Includes .env, node_modules, dist
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## PART 2 — SUPABASE STORAGE BUCKETS

These are cloud storage buckets — where all uploaded files actually live. Each bucket has its own access rules.

```
Supabase Storage
│
├── 🟢 gallery/                        ACCESS: Public read, staff write
│   ├── lodge/
│   │   └── {uuid}.jpg                 Lodge grounds, exterior, pool, etc.
│   ├── rooms/
│   │   └── room-{room_id}/
│   │       └── {uuid}.jpg             Room photos (bedroom, bathroom, view)
│   ├── activities/
│   │   └── {uuid}.jpg                 Tours, hiking, wildlife, safari
│   └── events/
│       └── {uuid}.jpg                 Wedding photos, corporate events
│
├── 🟢 feed/                           ACCESS: Public read, staff write
│   ├── images/
│   │   └── {uuid}.jpg                 Feed post static images
│   ├── videos/
│   │   └── {uuid}.mp4                 Feed post videos (max 50MB, h264)
│   └── gifs/
│       └── {uuid}.gif                 Feed post animated GIFs (max 5MB)
│
├── 🟢 flyers/                         ACCESS: Public read, staff write
│   └── {uuid}.jpg / {uuid}.pdf        Event flyers & promotional material
│   (supports JPG, PNG, PDF — PDF will be rendered as image preview)
│
├── 🔴 guest-docs/                     ACCESS: Private — staff admin only
│   └── {guest_id}/
│       ├── passport_{uuid}.jpg        Passport photo/scan
│       ├── id_{uuid}.jpg              National ID
│       └── visa_{uuid}.jpg            Visa (if applicable)
│
├── 🟡 guest-photos/                   ACCESS: Private — staff + guest owner
│   └── {guest_id}/
│       └── profile_{uuid}.jpg         Guest profile/avatar photo
│
├── 🟡 staff-photos/                   ACCESS: Private — staff only
│   └── {staff_id}/
│       └── profile_{uuid}.jpg         Staff profile photo
│
├── 🔴 maintenance/                    ACCESS: Private — staff only
│   └── ticket-{ticket_id}/
│       ├── before_{uuid}.jpg          Photo taken when issue was logged
│       ├── during_{uuid}.jpg          Work in progress (optional)
│       └── after_{uuid}.jpg           Resolved/completion photo
│
├── 🔴 guest-damage/                   ACCESS: Private — staff admin only
│   └── booking-{booking_id}/
│       ├── damage_{uuid}.jpg          Property damage by guest
│       └── damage_{uuid}.jpg          Multiple angles allowed
│
├── 🔴 backups/                        ACCESS: Private — admin only
│   └── lodge_{YYYY-MM-DD}.json        Nightly database export snapshots
│
└── 🔴 receipts/                       ACCESS: Private — staff only
    └── booking-{booking_id}/
        └── receipt_{uuid}.pdf          Generated PDF receipts (optional)
```

**Access key:**
- 🟢 **Public** — anyone with the URL can view (no login needed)
- 🟡 **Semi-private** — authenticated staff or the specific guest via signed URL
- 🔴 **Private** — only authenticated staff with correct role

---

## PART 3 — STORAGE RULES BY MEDIA TYPE

### Profile Photos (Guests & Staff)

| What | Bucket | Path | Who uploads | Who views |
|------|--------|------|-------------|-----------|
| Guest profile photo | `guest-photos` | `/{guest_id}/profile_{uuid}.jpg` | Guest (via portal) or staff | Staff + signed URL for guest |
| Staff profile photo | `staff-photos` | `/{staff_id}/profile_{uuid}.jpg` | Staff themselves or admin | Staff only |

**Implementation note:** When displaying an avatar, always try the Supabase URL first. If the file doesn't exist or returns 404, fall back to the `placeholder-guest.png` or `placeholder-staff.png` from `src/assets/images/`. The `Avatar.jsx` component handles this automatically with an `onError` handler and initials fallback.

---

### Identity Documents (Passports, IDs)

| What | Bucket | Path | Max size | Formats |
|------|--------|------|----------|---------|
| Passport / ID | `guest-docs` | `/{guest_id}/passport_{uuid}.jpg` | 10MB | JPG, PNG, PDF |
| Visa copy | `guest-docs` | `/{guest_id}/visa_{uuid}.jpg` | 10MB | JPG, PNG, PDF |

**Security note:** These files are **never** publicly accessible. Always generate a short-lived signed URL (expiry: 60 minutes) when a staff member needs to view one. Never store the public URL in the database — only store the file path, then call `supabase.storage.from('guest-docs').createSignedUrl(path, 3600)` on demand.

---

### Damage & Maintenance Photos

| What | Bucket | Path | Max per ticket | Formats |
|------|--------|------|----------------|---------|
| Maintenance issue | `maintenance` | `/ticket-{id}/before_{uuid}.jpg` | 5 photos | JPG, PNG |
| Repair completion | `maintenance` | `/ticket-{id}/after_{uuid}.jpg` | 3 photos | JPG, PNG |
| Guest damage | `guest-damage` | `/booking-{id}/damage_{uuid}.jpg` | 10 photos | JPG, PNG |

**Capture flow for maintenance:**
1. Staff taps camera icon in `MaintenanceLogger.jsx`
2. On mobile: opens native camera via `<input type="file" accept="image/*" capture="environment">` — this directly launches the rear camera
3. On desktop: opens file picker
4. Image is compressed client-side before upload (use `browser-image-compression` npm package, max 1200px wide, quality 0.8)
5. Upload to Supabase Storage, store returned path in `maintenance_tickets.photo_urls[]` array

---

### Gallery & Feed Media

| What | Bucket | Path | Max size | Formats |
|------|--------|------|----------|---------|
| Gallery image | `gallery` | `/{category}/{uuid}.jpg` | 5MB | JPG, PNG, WebP |
| Feed image post | `feed/images` | `/{uuid}.jpg` | 5MB | JPG, PNG, WebP |
| Feed video post | `feed/videos` | `/{uuid}.mp4` | 50MB | MP4 (h264) |
| Feed GIF post | `feed/gifs` | `/{uuid}.gif` | 5MB | GIF |
| Event flyer | `flyers` | `/{uuid}.jpg` or `/{uuid}.pdf` | 8MB | JPG, PNG, PDF |

**Video handling note:** For feed videos, set the `<video>` element to `autoplay muted loop playsInline`. Use IntersectionObserver so videos only play when 50%+ visible — pause all others. This prevents battery drain on mobile.

**Flyer display note:** PDF flyers need special handling. Store the PDF in the `flyers` bucket. In `FlierCard.jsx`, render PDFs using `<iframe src={signedUrl}>` or use the `react-pdf` package to show page 1 as a preview image. Always offer a "Download Flyer" link alongside the preview.

---

### Backups

| What | Bucket | Path | Retention |
|------|--------|------|-----------|
| Nightly DB export | `backups` | `/lodge_{YYYY-MM-DD}.json` | Keep last 30 days |

The backup JSON structure should be:
```json
{
  "exported_at": "2026-05-23T00:01:00Z",
  "version": "1.0",
  "tables": {
    "rooms": [...],
    "bookings": [...],
    "guests": [...],
    "tab_charges": [...],
    "stock_items": [...],
    "maintenance_tickets": [...]
  }
}
```

**Auto-cleanup:** After each backup, delete entries older than 30 days from the `backups` bucket.

---

## PART 4 — THE `storageHelpers.js` FILE

Put all Supabase Storage interactions in one file. Never call `supabase.storage` directly from components.

```js
// src/lib/storageHelpers.js
import { supabase } from './supabase'
import imageCompression from 'browser-image-compression'

// ─── Upload ───────────────────────────────────────────────────────────────

/**
 * Upload any image with automatic compression.
 * Returns the stored file path (not the full URL).
 */
export async function uploadImage(bucket, path, file, options = {}) {
  const compressionOptions = {
    maxSizeMB: options.maxSizeMB || 1,
    maxWidthOrHeight: options.maxWidth || 1200,
    useWebWorker: true,
  }
  const compressed = await imageCompression(file, compressionOptions)
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, compressed, { upsert: true })
  if (error) throw error
  return data.path
}

/**
 * Upload a raw file (PDF, video, GIF) without compression.
 */
export async function uploadFile(bucket, path, file) {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { upsert: true })
  if (error) throw error
  return data.path
}

// ─── Read ─────────────────────────────────────────────────────────────────

/**
 * Get a permanent public URL (only use for public buckets).
 */
export function getPublicUrl(bucket, path) {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}

/**
 * Get a signed URL for private buckets (expires in seconds).
 */
export async function getSignedUrl(bucket, path, expiresIn = 3600) {
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, expiresIn)
  if (error) throw error
  return data.signedUrl
}

// ─── Delete ───────────────────────────────────────────────────────────────

export async function deleteFile(bucket, path) {
  const { error } = await supabase.storage.from(bucket).remove([path])
  if (error) throw error
}

// ─── Helpers ──────────────────────────────────────────────────────────────

/**
 * Generate a unique filename with timestamp prefix.
 * e.g. generateFileName('profile', 'jpg') → "profile_1716412800000_a3f9.jpg"
 */
export function generateFileName(prefix, extension) {
  const ts = Date.now()
  const rand = Math.random().toString(36).slice(2, 6)
  return `${prefix}_${ts}_${rand}.${extension}`
}

/**
 * Get file extension from a File object.
 */
export function getExtension(file) {
  return file.name.split('.').pop().toLowerCase()
}

// ─── Specific upload paths ────────────────────────────────────────────────

export async function uploadGuestPhoto(guestId, file) {
  const ext = getExtension(file)
  const fileName = generateFileName('profile', ext)
  return uploadImage('guest-photos', `${guestId}/${fileName}`, file)
}

export async function uploadStaffPhoto(staffId, file) {
  const ext = getExtension(file)
  const fileName = generateFileName('profile', ext)
  return uploadImage('staff-photos', `${staffId}/${fileName}`, file)
}

export async function uploadGuestDoc(guestId, docType, file) {
  // docType: 'passport' | 'id' | 'visa'
  const ext = getExtension(file)
  const fileName = generateFileName(docType, ext)
  return uploadFile('guest-docs', `${guestId}/${fileName}`, file)
}

export async function uploadMaintenancePhoto(ticketId, phase, file) {
  // phase: 'before' | 'during' | 'after'
  const ext = getExtension(file)
  const fileName = generateFileName(phase, ext)
  return uploadImage('maintenance', `ticket-${ticketId}/${fileName}`, file, { maxWidth: 1600 })
}

export async function uploadDamagePhoto(bookingId, file) {
  const ext = getExtension(file)
  const fileName = generateFileName('damage', ext)
  return uploadImage('guest-damage', `booking-${bookingId}/${fileName}`, file, { maxWidth: 1600 })
}

export async function uploadGalleryImage(category, file) {
  // category: 'lodge' | 'rooms' | 'activities' | 'events'
  const ext = getExtension(file)
  const fileName = generateFileName('img', ext)
  return uploadImage('gallery', `${category}/${fileName}`, file, { maxSizeMB: 2, maxWidth: 2400 })
}

export async function uploadFeedMedia(file) {
  const ext = getExtension(file)
  if (['mp4', 'mov'].includes(ext)) {
    const fileName = generateFileName('video', 'mp4')
    return { path: await uploadFile('feed', `videos/${fileName}`, file), type: 'video' }
  } else if (ext === 'gif') {
    const fileName = generateFileName('gif', 'gif')
    return { path: await uploadFile('feed', `gifs/${fileName}`, file), type: 'gif' }
  } else {
    const fileName = generateFileName('img', ext)
    return { path: await uploadImage('feed', `images/${fileName}`, file), type: 'image' }
  }
}

export async function uploadFlyer(file) {
  const ext = getExtension(file)
  const fileName = generateFileName('flyer', ext)
  if (ext === 'pdf') {
    return uploadFile('flyers', fileName, file)
  }
  return uploadImage('flyers', fileName, file, { maxSizeMB: 3, maxWidth: 2000 })
}
```

---

## PART 5 — THE `ImageUploader.jsx` COMPONENT

This is the universal upload widget used everywhere in the app. Drop it into any form.

```
Props:
  bucket        — which storage bucket ('gallery', 'maintenance', etc.)
  path          — storage path within the bucket
  onUpload      — callback(storagePath) called after successful upload
  onDelete      — optional callback when image is removed
  accept        — MIME types, default "image/*"
  capture       — "environment" (rear camera) | "user" (selfie) | undefined
  multiple      — boolean, default false
  maxFiles      — number, default 1
  label         — string shown above the dropzone
  preview       — boolean, show thumbnail preview after upload, default true
  existingUrl   — pre-populate with an already-uploaded image URL
  disabled      — boolean

Visual states:
  idle          — dashed border, upload icon, "Tap to upload or drag here"
  drag-over     — solid border, colour change, "Drop to upload"
  uploading     — progress bar animation, file name shown
  success       — thumbnail preview, file name, delete (×) button
  error         — red border, error message, retry button
```

**Camera capture on mobile:** When `capture="environment"` is set, the input opens the rear camera directly on iOS/Android without showing the file picker. Use this for all damage and maintenance photos.

---

## PART 6 — `.gitignore` (IMPORTANT)

Never commit these to version control:

```
# Environment secrets
.env
.env.local
.env.production

# Dependencies
node_modules/
dist/
.vite/

# OS junk
.DS_Store
Thumbs.db

# Editor
.vscode/settings.json
.idea/

# PWA generated files
public/sw.js
public/workbox-*.js

# Local uploads (never commit actual media files)
src/assets/uploads/
*.local
```

---

## PART 7 — `.env.example` (commit this file — no secrets)

```
# Copy this file to .env and fill in your values
# Never commit .env — only commit .env.example

VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here

# Lodge WhatsApp number (with country code, no + sign)
VITE_LODGE_WHATSAPP_NUMBER=2637XXXXXXXX

# Lodge GPS for map link
VITE_LODGE_LAT=-20.1486
VITE_LODGE_LNG=28.5722

# Payment gateway (DPO Group)
VITE_DPO_COMPANY_TOKEN=your_dpo_token

# App URL (used in WhatsApp share links)
VITE_APP_URL=https://musasahills.co.zw
```

---

## PART 8 — NAMING CONVENTIONS

Follow these rules consistently or the AI assistant will generate inconsistent paths.

| Thing | Convention | Example |
|-------|-----------|---------|
| Component files | PascalCase | `GuestTabLedger.jsx` |
| Hook files | camelCase, prefix `use` | `useMediaUpload.js` |
| Helper/lib files | camelCase | `storageHelpers.js` |
| Page files | PascalCase | `GuestPortal.jsx` |
| CSS modules | camelCase | `feedPost.module.css` |
| Storage paths | kebab-case with IDs | `ticket-abc123/before_xyz.jpg` |
| Env variables | SCREAMING_SNAKE_CASE | `VITE_SUPABASE_URL` |
| Database tables | snake_case | `maintenance_tickets` |
| Database columns | snake_case | `photo_urls` |
| React Query keys | array of strings | `['bookings', roomId]` |

---

## PART 9 — PACKAGE DEPENDENCIES (complete list)

```json
{
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "react-router-dom": "^6",
    "@supabase/supabase-js": "^2",
    "framer-motion": "^11",
    "lucide-react": "^0.383",
    "@tanstack/react-query": "^5",
    "react-hot-toast": "^2",
    "browser-image-compression": "^2",
    "jszip": "^3",
    "react-pdf": "^7",
    "date-fns": "^3"
  },
  "devDependencies": {
    "vite": "^5",
    "@vitejs/plugin-react": "^4",
    "vite-plugin-pwa": "^0.19",
    "tailwindcss": "^3",
    "postcss": "^8",
    "autoprefixer": "^10"
  }
}
```

**Why each package:**
- `framer-motion` — feed scroll animations, modal slides, like button spring
- `browser-image-compression` — compress photos before upload (critical for mobile)
- `jszip` — unzip bulk gallery uploads client-side
- `react-pdf` — render first page of PDF flyers as image preview
- `date-fns` — date formatting, night count calculation, 48h expiry checks
- `@tanstack/react-query` — caching, background refetch, optimistic updates for feed

---

## PART 10 — QUICK REFERENCE: WHICH BUCKET FOR WHAT

| Scenario | Bucket | Public? |
|----------|--------|---------|
| Guest uploads their own profile selfie | `guest-photos` | No — signed URL |
| Staff adds a face photo to a staff account | `staff-photos` | No — signed URL |
| Guest uploads passport at check-in | `guest-docs` | No — signed URL |
| Staff photographs a leaking tap | `maintenance` | No — signed URL |
| Staff photographs damage after guest checkout | `guest-damage` | No — signed URL |
| Lodge posts a sunset photo to the feed | `feed/images` | Yes |
| Lodge posts a promo video to the feed | `feed/videos` | Yes |
| Staff adds room photos to the gallery | `gallery/rooms` | Yes |
| Admin uploads a weekend event flyer | `flyers` | Yes |
| System creates nightly database backup | `backups` | No — admin only |
| App generates a PDF receipt | `receipts` | No — signed URL |

---

*Keep this guide open while building. Every upload in the app maps to one of these buckets and paths.*
