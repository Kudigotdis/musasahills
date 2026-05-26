// Wireframe HTML strings extracted from all 7 musasa_missing_wireframes*.html files
// Auto-generated — File 1: S1-S6,GU1-GU3,O1-O6,R1-R3
// File 2: 46 states (A-J)
// File 3: 14 critical states
// File 4: 19 advanced states
// File 5: 8 quest/map states
// File 6: 8 gallery states
// File 7: 18 complete-feature states

const wf = {

  AP1: `<div class="lbl">AP1 · Provider commission payout</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">PROVIDER PAYOUTS</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="card"><div class="flex-between"><span>Safari Trails Co.</span><span class="pv">$187.50 owed</span></div><div class="pr"><span>Matobo Hills (×3)</span><span>$56.25</span></div><div class="pr"><span>Wildlife tour (×2)</span><span>$131.25</span></div><div class="pbp">Mark as paid</div></div><div class="pb">Export settlement report
    </div>`,

  AS1: `<div class="lbl">HK1 · Assign cleaners to rooms</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">CLEANER ASSIGNMENTS</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="card"><div><strong>Room 1</strong> (Dirty)</div><div class="pi" style="display:flex;justify-content:space-between">Assign to: Grace ▾</div></div><div class="card"><div><strong>Room 3</strong> (Dirty)</div><div class="pi" style="display:flex;justify-content:space-between">Assign to: Samuel ▾</div></div><div class="pbp">Save assignments & notify staff</div><div class="pb">View today’s team workload
    </div>`,

  BM1: `<div class="lbl">BM1 · Bulk WhatsApp / SMS</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">BULK MESSAGE</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="pi">Recipients: All in‑house guests (4)</div><div class="pi" style="min-height:45px">Good evening! Tomorrow’s breakfast is served from 7–10am. Reply with any dietary needs.</div><div class="ci"><div class="chk"></div><span>Schedule for later</span></div><div class="pbp">Send via WhatsApp</div><div class="pb">Send via SMS backup
    </div>`,

  BR1: `<div class="lbl">BK1 · Restore backup wizard</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">RESTORE BACKUP</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="ab ae">⚠ This will overwrite current data. Recommended only after full system backup.</div><div class="card"><div>File: lodge_2026-05-21.json</div><div class="pr"><span>Size</span><span>138 KB</span></div><div class="pr"><span>Records</span><span>42 bookings, 15 guests</span></div></div><div class="ci"><div class="chk"></div><span>Create safety backup before restore</span></div><div class="pb pbd">Proceed with restore
    </div>`,

  CL1: `<div class="lbl">CAL1 · Availability by date</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">CHECK AVAILABILITY</span></div><div class="pc"><div class="psec">June 2026</div><div class="calendar-grid"><div class="calendar-day">S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div><div class="calendar-day">1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div><div>7</div><div>8</div><div class="calendar-day available">9</div><div class="calendar-day available">10</div><div class="calendar-day partial">11</div><div class="calendar-day booked">12</div><div class="calendar-day booked">13</div><div>14</div></div><div class="ci"><div class="chk chkd"></div><span>Available</span><div class="chk" style="background:#fef3c7"></div><span>Partial</span><div class="chk" style="background:#fee2e2"></div><span>Booked</span></div><div class="pbp">Select dates → Book now
    </div>`,

  CM3: `<div class="lbl">G3 · Manual message composer</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">SEND TO GUEST</span></div><div class="pc"><div class="pi">Recipient: J. Smith (Rm 1)</div><div class="pi" style="min-height:45px">Your taxi has arrived at the gate.</div><div class="pb pbp">Send via WhatsApp
    </div>`,

  CM4: `<div class="lbl">G4 · Template editor</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">TEMPLATES</span></div><div class="pc"><div class="card"><div><strong>Booking confirmation</strong><br><span style="font-size:7px">Hi {guest}, your stay is confirmed...</span></div><div class="pb">Edit template</div></div><div class="pb pbp">+ New template
    </div>`,

  DC1: `<div class="lbl">DOC1 · Guest document upload (pre-arrival)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">UPLOAD ID</span></div><div class="pc"><div class="pi">Passport / National ID</div><div class="photo-upload" style="background:var(--color-background-secondary);border-radius:8px;padding:8px;text-align:center">📄 Passport_JohnSmith.pdf<br><span class="pbp" style="display:inline-block;width:auto">+ Upload file</span></div><div class="ab ai">Securely stored for compliance. Only staff with admin role can view.</div><div class="pbp">Save document
    </div>`,

  DC2: `<div class="lbl">DOC2 · Staff view/download guest docs</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GUEST DOCUMENTS</span></div><div class="pc"><div class="card"><div class="flex-between"><span>J. Smith · Passport</span><span class="pbp" style="width:auto">View</span></div></div><div class="card"><div class="flex-between"><span>M. Ndlovu · ID</span><span class="pbp" style="width:auto">View</span></div></div><div class="pb">Download all as ZIP
    </div>`,

  DG1: `<div class="lbl">DGD1 · Guest view (in-room)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">WELCOME TO MUSASA</span></div><div class="pc"><div><strong>J. Smith · Room 1</strong></div><div class="card"><div class="flex-between"><span>📶 WiFi password</span><span>musasa2026!</span></div><div class="flex-between"><span>🍽️ Restaurant hours</span><span>7am–9pm</span></div><div class="flex-between"><span>🧺 Request housekeeping</span><span class="pbp" style="width:auto;margin:0">Send</span></div><div class="flex-between"><span>🚕 Order taxi</span><span class="pbp" style="width:auto;margin:0">Call</span></div></div><div class="pb">View spa menu</div><div class="pb">Call front desk (0)
    </div>`,

  DPR1: `<div class="lbl">DP1 · Rule engine (occupancy‑based)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">DYNAMIC PRICING</span><span class="new-badge">NEW</span></div><div class="pc"><div class="psec">Base rate: $120</div><div class="pr"><span>Occupancy &gt; 80%</span><span>+15% → $138</span></div><div class="pr"><span>Occupancy &gt; 95%</span><span>+30% → $156</span></div><div class="pr"><span>Last‑minute (&lt;3 days)</span><span>+10% → $132</span></div><div class="pr"><span>Weekend (Fri‑Sat)</span><span>+20% → $144</span></div><div class="psec">Advanced settings</div><div class="ci"><div class="chk chkd"></div><span>Auto‑apply to all rooms</span></div><div class="ci"><div class="chk"></div><span>Exclude during events</span></div><div class="pbp">Save & simulate
    </div>`,

  DS1: `<div class="lbl">DP2 · Seasonal & event multipliers</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">SEASONAL RULES</span></div><div class="pc"><div class="card"><div class="flex-between"><span>🇿🇼 Independence (Apr 18)</span><span class="tag tag-y">+25%</span></div><div>Min stay: 3 nights</div></div><div class="card"><div class="flex-between"><span>🎄 Christmas week</span><span class="tag tag-y">+40%</span></div><div>Peak: Dec 20–Jan 2</div></div><div class="card"><div class="flex-between"><span>🦁 Low season (Feb–Mar)</span><span class="tag tag-g">−15%</span></div><div>Promo code: LOWSEASON</div></div><div class="pbp">+ Add custom date rule
    </div>`,

  FS1: `<div class="lbl">FS1 · Split bill (folio splitting)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">SPLIT FOLIO</span><span class="new-badge">MISSING</span></div><div class="pc"><div><strong>Room 2</strong> · 2 guests</div><div class="card"><div class="pr"><span>Accommodation</span><span>$360</span></div><div class="pr"><span>Transport</span><span>$40</span></div><div class="pr"><span>Bar charges</span><span>$28</span></div></div><div class="psec">Allocate charges</div><div class="ci"><div class="chk chkd"></div><span>Guest A (M. Ndlovu) — $220</span></div><div class="ci"><div class="chk chkd"></div><span>Guest B (T. Dube) — $208</span></div><div class="pb pbp">Generate split invoices
    </div>`,

  GA1: `<div class="lbl">GAL1 · Main gallery hub</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">LODGE GALLERY</span></div><div class="pc"><div style="display:flex;gap:4px;margin-bottom:8px"><div class="pbp" style="margin:0;flex:1">Lodge</div><div class="pb" style="margin:0;flex:1">Rooms</div><div class="pb" style="margin:0;flex:1">Activities</div><div class="pb" style="margin:0;flex:1">Events</div></div><div class="gallery-grid"><div class="gallery-thumb">🏊</div><div class="gallery-thumb">🍽️</div><div class="gallery-thumb">🌿</div><div class="gallery-thumb">🏔️</div><div class="gallery-thumb">🔥</div><div class="gallery-thumb">🛏️</div></div><div class="pb">View all 42 photos
    </div>`,

  GA2: `<div class="lbl">GAL2 · Room type gallery (Acacia Suite)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">ACACIA SUITE</span><span class="new-badge">8 PHOTOS</span></div><div class="pc"><div class="gallery-grid"><div class="gallery-thumb" style="background:#2563eb20">🛏️</div><div class="gallery-thumb" style="background:#2563eb20">🛁</div><div class="gallery-thumb" style="background:#2563eb20">🪴</div><div class="gallery-thumb" style="background:#2563eb20">🚪</div><div class="gallery-thumb" style="background:#2563eb20">🪟</div><div class="gallery-thumb" style="background:#2563eb20">🧺</div></div><div class="pb">Tap to view fullscreen</div><div class="pb">Request this room →
    </div>`,

  GA3: `<div class="lbl">GAL3 · Activity gallery</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MATOBO HILLS TOUR</span></div><div class="pc"><div class="gallery-grid"><div class="gallery-thumb">🦏</div><div class="gallery-thumb">⛰️</div><div class="gallery-thumb">🪨</div></div><div class="ab ai">Guided tours available daily. See photos from recent guests.</div><div class="pb">Book this activity
    </div>`,

  GA4: `<div class="lbl">GAL4 · Media library manager</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MEDIA LIBRARY</span></div><div class="pc"><div class="pbp">+ Upload new images</div><div class="card"><div class="flex-between"><span>🏊 Pool area (3 images)</span><span class="tag">Reorder</span></div><div class="flex-between"><span>🍽️ Restaurant (5 images)</span><span>Edit</span></div><div class="flex-between"><span>🛏️ Room 1 (8 images)</span><span>Edit</span></div></div><div class="pb">Bulk upload (ZIP)</div><div class="pb">Set cover image per category
    </div>`,

  GA5: `<div class="lbl">GAL5 · Image editor & captioning</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">EDIT IMAGE</span></div><div class="pc"><div class="gallery-thumb" style="height:80px;margin-bottom:6px">🖼️</div><div class="pi">Caption: "Sunset view from pool deck"</div><div class="ci"><div class="chk chkd"></div><span>Show in lobby slideshow</span></div><div class="pbp">Save changes</div><div class="pbd">Delete image
    </div>`,

  GA6: `<div class="lbl">GAL6 · Gallery categories setup</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GALLERY CATEGORIES</span></div><div class="pc"><div class="card"><div class="flex-between"><span>🏔 Lodge & grounds</span><span>12 images</span></div><div class="flex-between"><span>🛏️ Rooms</span><span>24 images</span></div><div class="flex-between"><span>🌿 Activities</span><span>6 images</span></div><div class="flex-between"><span>🎉 Events / weddings</span><span>8 images</span></div></div><div class="pbp">+ Add new category
    </div>`,

  GA7: `<div class="lbl">GAL7 · Room confirmation with gallery link</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">YOUR ROOM</span></div><div class="pc"><div><strong>Acacia Suite confirmed</strong></div><div class="gallery-grid" style="grid-template-columns:repeat(4,1fr)"><div class="gallery-thumb" style="height:35px">🛏️</div><div class="gallery-thumb" style="height:35px">🛁</div><div class="gallery-thumb" style="height:35px">🪴</div><div class="gallery-thumb" style="height:35px">🚪</div></div><div class="pb">View full room gallery
    </div>`,

  GA8: `<div class="lbl">GAL8 · WhatsApp share of gallery image</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">SHARE PHOTO</span></div><div class="pc"><div class="gallery-thumb" style="height:80px">🏔️</div><div class="ci"><div class="chk"></div><span>Send to guest via WhatsApp</span></div><div class="pbp">Share now
    </div>`,

  GB1: `<div class="lbl">GB1 · Create group booking</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GROUP BOOKING</span></div><div class="pc"><div class="pi">Event name: Chitate Wedding</div><div class="pi">Dates: Oct 10–12, 2026</div><div class="pi">Rooms to block: All 6 rooms</div><div class="pr"><span>Room rate (special)</span><span>$110 / night</span></div><div class="pr"><span>Master deposit paid</span><span class="pbs">$2,782.50</span></div><div class="pbp">Reserve group block</div><div class="pb">Generate master invoice
    </div>`,

  GB2: `<div class="lbl">GB2 · Per-guest folios (sub-accounts)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GROUP FOLIOS</span></div><div class="pc"><div class="card"><div class="flex-between"><span>M. Ndlovu (Room 2)</span><span>$450</span></div><div class="pb">View bill</div></div><div class="card"><div class="flex-between"><span>T. Dube (Room 3)</span><span>$450</span></div><div class="pb">View bill</div></div><div class="pbp">Assign charges to group master
    </div>`,

  GM1: `<div class="lbl">MAP1 · In booking confirmation (guest view)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">BOOKING CONFIRMED</span></div><div class="pc"><div class="ab as">✓ Your stay is confirmed. Need directions?</div><div class="pb map-button" style="background:#34a853;color:white">🗺️ Get directions on Google Maps</div><div class="pb">Add to calendar
    </div>`,

  GM2: `<div class="lbl">MAP2 · In transit dispatch (staff)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">SEND LOCATION TO DRIVER</span></div><div class="pc"><div><strong>Guest: M. Ndlovu</strong><br><span style="font-size:7px">Pickup: Harare airport</span></div><div class="pb map-button" style="background:#34a853;color:white">🗺️ Share lodge location with driver</div><div class="pb">Notify guest of ETA
    </div>`,

  GP1: `<div class="lbl">GP1 · Guest in‑stay self‑service portal</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MY STAY</span><span class="new-badge">MISSING</span></div><div class="pc"><div><strong>J. Smith · Room 1</strong><br><span style="font-size:7px">Check‑out May 19</span></div><div class="card"><div class="pr"><span>Current tab</span><span class="pv">$285.00</span></div><div class="pbp" style="margin-top:3px">View full bill</div></div><div class="psec">Requests</div><div class="ci"><div class="chk"></div><span>Extra towels</span></div><div class="ci"><div class="chk"></div><span>Room service menu</span></div><div class="pb">Send request to staff
    </div>`,

  GQ1: `<div class="lbl">GQ1 · Complete guest profile form</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">TELL US ABOUT YOU</span><span class="new-badge">REQUIRED</span></div><div class="pc"><div class="photo-upload"><div class="avatar-placeholder">📷</div><div class="pbp" style="width:auto;display:inline-block;margin-top:4px">+ Upload profile photo</div><span style="font-size:7px;color:var(--color-text-tertiary)">JPG or PNG, max 5MB</span></div><div class="pi">Full name: M. Ndlovu</div><div class="pi">Email: ndlovu@example.com</div><div class="pi">Phone: +263 77 123 4567</div><div class="pi">Coming from (city/country): Harare, Zimbabwe</div><div class="pi">Passport / ID number: ••••••••</div><div class="psec">Travel info</div><div class="pi">Flight / bus number (optional): FN 8222</div><div class="pbp">Save & continue →
    </div>`,

  GQ2: `<div class="lbl">GQ2 · Map directions to lodge</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GET DIRECTIONS</span></div><div class="pc"><div style="text-align:center;margin-bottom:6px"><span style="font-size:24px">📍</span></div><div class="card"><div><strong>Musasa Hills Lodge</strong></div><div>123 Hillside Road, Bulawayo, Zimbabwe</div><div class="pr"><span>GPS coordinates</span><span>-20.1486, 28.5722</span></div></div><div class="pb map-button" style="background:#34a853;color:white;display:flex;gap:5px;align-items:center;justify-content:center">🗺️ Open in Google Maps</div><div class="pb" style="background:#4285f4;color:white">🌐 Open Apple Maps</div><div class="ab ai">Tap to launch navigation from your current location to the lodge.
    </div>`,

  GQ3: `<div class="lbl">GQ3 · Guest profile with photo & origin</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GUEST PROFILE</span></div><div class="pc"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><div style="width:40px;height:40px;border-radius:50%;background:#2563eb;display:flex;align-items:center;justify-content:center;color:white;font-size:16px">MN</div><div><strong>M. Ndlovu</strong><br><span style="font-size:7px">Member since May 2026</span></div></div><div class="card"><div class="pr"><span>📧 Email</span><span>ndlovu@example.com</span></div><div class="pr"><span>📞 Phone</span><span>+263 77 123 4567</span></div><div class="pr"><span>📍 Coming from</span><span class="pv">Harare, Zimbabwe</span></div><div class="pr"><span>🛂 ID/Passport</span><span>AA123456</span></div><div class="pr"><span>✈️ Flight/bus</span><span>FN 8222</span></div></div><div class="pbp">Edit questionnaire data</div><div class="pb">View document uploads
    </div>`,

  GQ4: `<div class="lbl">GQ4 · Map button from guest profile</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GUEST ACTIONS</span></div><div class="pc"><div class="card"><div><strong>Quick actions for M. Ndlovu</strong></div><div class="pb map-button" style="background:#34a853;color:white;margin-top:4px;display:flex;gap:5px;align-items:center;justify-content:center">🗺️ Directions to lodge (Google Maps)</div><div class="pb">Send WhatsApp message</div><div class="pb">Email pre‑arrival info</div></div><div class="ab ai">Staff can also tap the map button to assist the guest with navigation or share the location.
    </div>`,

  GQ5: `<div class="lbl">GQ5 · Secure link sent to guest</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">COMPLETE YOUR PROFILE</span></div><div class="pc"><div class="ab as">✓ Your booking is confirmed. Please complete your profile so we can personalise your stay.</div><div class="card"><div>M. Ndlovu · Room 2 · Jun 12–15</div></div><div class="pbp">Continue to questionnaire →</div><div style="font-size:7px;color:var(--color-text-tertiary);margin-top:6px">This link expires 48h before check‑in.
    </div>`,

  GQ6: `<div class="lbl">GQ6 · Admin: questionnaire responses list</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">QUESTIONNAIRE RESPONSES</span></div><div class="pc"><div class="card"><div class="flex-between"><span>M. Ndlovu</span><span class="tag tag-g">Completed</span></div><div>From: Harare | Photo: ✓</div></div><div class="card"><div class="flex-between"><span>J. Smith</span><span class="tag tag-y">Pending</span></div><div>Reminder sent May 22</div></div><div class="pb">Export all guest data (CSV)</div><div class="pbp">Send bulk reminder
    </div>`,

  GU1: `<div class="lbl">G1 · Guest search & directory</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GUEST DIRECTORY</span><span class="new-badge">NEW</span></div><div class="pc"><div class="pi" style="margin-bottom:6px">🔍 Search by name / booking ID</div><div class="card"><div class="flex-between"><span><strong>J. Smith</strong><br><span style="font-size:7px">3 stays · last May 2026</span></span><span class="tag tag-g">Clean</span></div><div class="pb" style="margin-top:4px">View profile ›</div></div><div class="card"><div class="flex-between"><span><strong>T. Phiri</strong><br><span style="font-size:7px">policy violation</span></span><span class="tag tag-r">Flagged</span></div><div class="pb" style="margin-top:4px">View profile ›
    </div>`,

  GU2: `<div class="lbl">G2 · Guest profile & history</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">GUEST PROFILE</span></div><div class="pc"><div class="flex-between"><div><strong>J. Smith</strong><br><span style="font-size:7px">+263 77 123 4567</span></div><span class="tag">No violations</span></div><div class="psec">Preferences</div><div class="pr"><span class="pl">Dietary</span><span>Vegetarian</span></div><div class="psec">Stay history</div><div class="pr"><span>May 17–19 2026</span><span>Room 1 · $285</span></div><div class="pb">Add violation flag
    </div>`,

  GU3: `<div class="lbl">G3 · Pre‑arrival responses (staff)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">PRE‑ARRIVAL BRIEF</span></div><div class="pc"><div><strong>M. Ndlovu · Room 2</strong><br><span style="font-size:7px">Arrives Jun 12</span></div><div class="ab as">✓ Form received May 23</div><div class="pr"><span class="pl">Dietary</span><span>None</span></div><div class="pr"><span class="pl">ETA</span><span>14:00</span></div><div class="ci"><div class="chk chkd"></div><span>Forwarded to kitchen</span></div><div class="pb pbp">Forward to driver
    </div>`,

  GU4: `<div class="lbl">G4 · Guest violation flagging</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">FLAG GUEST</span></div><div class="pc"><div class="pi">T. Phiri · Room 5</div><div class="psec">Violation type</div><div class="ci"><div class="chk chkd"></div><span>Arrived with child (policy breach)</span></div><div class="ci"><div class="chk"></div><span>Property damage</span></div><div class="ci"><div class="chk"></div><span>No‑show / deposit forfeited</span></div><div class="pb pbd">Add to blacklist</div><div class="pb">Log only (no ban)
    </div>`,

  GU5: `<div class="lbl">G5 · Guest blacklist/watchlist</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">BLACKLIST</span></div><div class="pc"><div class="card"><div class="flex-between"><span>T. Phiri</span><span class="tag tag-r">Banned</span></div><div style="font-size:7px">Reason: underage guest + deposit forfeit · May 2026</div><div class="pb">Remove from blacklist</div></div><div class="pb pbp">+ Add manual entry
    </div>`,

  H1: `<div class="lbl">H1 · Occupancy forecast (30d)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">OCCUPANCY FORECAST</span></div><div class="pc"><div class="pr"><span>Current bookings</span><span>64%</span></div><div class="pr"><span>Projected (trend)</span><span>78%</span></div><div class="slider-row"><span>RevPAR</span><div class="slider-track"><div class="slider-fill" style="width:70%"></div></div><span>$98</span></div><div class="pb">View details
    </div>`,

  H2: `<div class="lbl">H2 · Revenue by channel</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">CHANNEL PERFORMANCE</span></div><div class="pc"><div class="pr"><span>Direct (walk‑in)</span><span>$4,200</span></div><div class="pr"><span>Online portal</span><span>$8,100</span></div><div class="pr"><span>Event/wedding</span><span>$5,565</span></div><div class="pb">Export channel mix
    </div>`,

  H3: `<div class="lbl">H3 · Housekeeping efficiency</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">HK EFFICIENCY</span></div><div class="pc"><div class="pr"><span>Avg min / room</span><span>22 min</span></div><div class="pr"><span>Cost per clean</span><span>$8.50</span></div><div class="pr"><span>Cleaner utilization</span><span>86%</span>
    </div>`,

  H4: `<div class="lbl">H4 · Inventory variance report</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">STOCK VARIANCE</span></div><div class="pc"><div class="pr"><span>Tonic water</span><span class="tag tag-r">-16</span></div><div class="pr"><span>Coffee beans</span><span class="tag tag-y">-1</span></div><div class="pr"><span>Laundry detergent</span><span class="tag tag-r">-3</span></div><div class="pb">Reconcile now
    </div>`,

  H5: `<div class="lbl">H5 · Staff activity report</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">STAFF ACTIONS</span></div><div class="pc"><div class="pr"><span>Thabo (Admin)</span><span>142 actions</span></div><div class="pr"><span>Grace (Cleaner)</span><span>89 actions</span></div><div class="pr"><span>Samuel (Driver)</span><span>23 actions</span>
    </div>`,

  HO1: `<div class="lbl">HK‑OFF1 · Offline mode dashboard</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot da"></span></span></div><div class="ph"><span class="pht">HK APP · GRACE</span><span class="offline-badge">📡 OFFLINE</span></div><div class="pc"><div class="ab aw">All changes saved locally. 3 pending actions to sync.</div><div class="card"><div class="flex-between"><span><strong>Room 1</strong> · Express refresh</span><div class="chk chkd"></div></div><div class="flex-between"><span><strong>Room 2</strong> · Full clean</span><div class="chk"></div></div><div class="flex-between"><span><strong>Room 3</strong> · Linen swap</span><div class="chk">
    </div>`,

  HO2: `<div class="lbl">HK‑OFF2 · Offline checklist detail</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot da"></span></span></div><div class="ph"><span class="pht">ROOM 2 · TASKS</span><span class="offline-badge">💾 SAVED LOCALLY</span></div><div class="pc"><div class="ci"><div class="chk chkd"></div><span>✅ Vacuum floor</span></div><div class="ci"><div class="chk"></div><span>Change bed sheets</span></div><div class="ci"><div class="chk"></div><span>Restock toiletries</span></div><div class="ci"><div class="chk"></div><span>Wipe mirrors</span></div><div class="pi" style="margin-top:6px">Notes (stored offline): "Towels need replacement"</div><div class="pbp">✓ Mark complete & store
    </div>`,

  HO3: `<div class="lbl">HK‑OFF3 · Sync queue manager</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">PENDING SYNC</span><span class="tag tag-y">3 items</span></div><div class="pc"><div class="card"><div>Room 1 · completed 09:34</div><div>Room 2 · checklist change 09:45</div><div>Linen request · Room 3 09:50</div></div><div class="ab as">Last sync: May 23 10:00 (all OK)</div><div class="pbp">Force sync now
    </div>`,

  I1: `<div class="lbl">I1 · Offline mode banner</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot da"></span></span></div><div class="ph" style="background:#fef3c7"><span class="pht">📡 OFFLINE MODE</span><span>3 queued</span></div><div class="pc"><div class="ab aw">Changes saved locally. Will sync when online.</div><div class="pb">View pending queue
    </div>`,

  I2: `<div class="lbl">I2 · Session expired modal</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">SESSION EXPIRED</span></div><div class="pc" style="text-align:center; display:flex; flex-direction:column; justify-content:center; min-height:180px"><div style="font-size:20px">⏰</div><div>Your session has expired. Please log in again.</div><div class="pb pbp" style="margin-top:12px">Re‑authenticate
    </div>`,

  I3: `<div class="lbl">I3 · Printer not found fallback</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">PRINT ERROR</span></div><div class="pc"><div class="ab ae">⚠ No printer detected.</div><div class="pb">Save as PDF</div><div class="pb">Send via WhatsApp
    </div>`,

  I4: `<div class="lbl">I4 · Low storage warning</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dr"></span></span></div><div class="ph"><span class="pht">LOW STORAGE</span></div><div class="pc"><div class="ab aw">Local database is 92% full. Please free space or run backup cleanup.</div><div class="pb pbd">Delete old backups</div><div class="pb">Export & purge logs
    </div>`,

  I5: `<div class="lbl">I5 · Role switch (admin → cleaner view)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">CLEANER MOCK VIEW</span></div><div class="pc"><div class="ab ai">You are viewing as Cleaner (training mode). Billing hidden.</div><div class="card"><div>Room 1 · Dirty · Express refresh</div><div class="pb pbp">Mark clean</div></div><div class="pb">Exit training mode
    </div>`,

  IA1: `<div class="lbl">INT2 · Accounting export (QuickBooks)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">ACCOUNTING EXPORT</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="card"><div class="pr"><span>Journal entries (May)</span><span>42</span></div><div class="pr"><span>Total revenue</span><span>$14,200</span></div></div><div class="ci"><div class="chk chkd"></div><span>QuickBooks Online</span></div><div class="ci"><div class="chk"></div><span>Xero (CSV)</span></div><div class="pbp">Export & sync now
    </div>`,

  IR1: `<div class="lbl">INT1 · RMS API integration (e.g., IDeaS)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">RMS CONNECTOR</span></div><div class="pc"><div class="pi">IDeaS API key: ••••••••</div><div class="pr"><span>Last auto‑optimization</span><span>May 23 02:00</span></div><div class="ci"><div class="chk chkd"></div><span>Allow RMS to override rates</span></div><div class="ci"><div class="chk"></div><span>Sync length‑of‑stay controls</span></div><div class="pbp">Test connection
    </div>`,

  IW1: `<div class="lbl">INT1 · API key / webhook management</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">API & WEBHOOKS</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="card"><div class="pr"><span>Payment gateway (DPO)</span><span class="tag tag-g">Active</span></div><div class="pr"><span>WhatsApp (Twilio)</span><span class="tag tag-g">Active</span></div><div class="pr"><span>Channel manager</span><span class="tag tag-y">Needs reauth</span></div></div><div class="pi">Regenerate webhook secret</div><div class="pbp">Test all integrations
    </div>`,

  J1: `<div class="lbl">J1 · Data import (CSV)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">IMPORT DATA</span></div><div class="pc"><div class="pb pbp">Upload CSV (bookings)</div><div class="ci"><div class="chk"></div><span>Overwrite conflicting records</span></div><div class="pb">Map columns
    </div>`,

  J2: `<div class="lbl">J2 · Export guest list</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">EXPORT GUESTS</span></div><div class="pc"><div class="ci"><div class="chk chkd"></div><span>Include past stays</span></div><div class="ci"><div class="chk"></div><span>Only current/upcoming</span></div><div class="pb pbp">Export as CSV
    </div>`,

  J3: `<div class="lbl">J3 · Offline sync queue manager</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot da"></span></span></div><div class="ph"><span class="pht">SYNC QUEUE (3)</span></div><div class="pc"><div class="card"><div>New booking: M. Ndlovu · pending</div><div>Room 4 maintenance ticket · pending</div><div>Tab charge $10 · pending</div><div class="pb pbp">Retry all now
    </div>`,

  KP1: `<div class="lbl">KPI1 · Executive dashboard</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">REVENUE KPIs</span></div><div class="pc"><div class="card"><div class="pr"><span>RevPAR (last 30d)</span><span class="pv">$98.50</span></div><div class="pr"><span>ADR (avg daily rate)</span><span class="pv">$142.00</span></div><div class="pr"><span>Occupancy %</span><span class="pv">69%</span></div><div class="pr"><span>vs last year</span><span class="tag tag-g">+5.2%</span></div></div><div class="pr"><span>Projected month end</span><span>$24,350</span></div><div class="pb">View trend charts
    </div>`,

  LP1: `<div class="lbl">LP1 · Loyalty dashboard (guest view)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MY LOYALTY</span></div><div class="pc"><div class="card" style="text-align:center"><div style="font-size:18px">🏆</div><div><strong>J. Smith</strong> · Silver tier</div><div class="pr"><span>Points balance</span><span class="pv">2,450</span></div><div class="pr"><span>Next tier (Gold)</span><span>5,000 points → 10% off</span></div></div><div class="psec">Recent activity</div><div class="pr"><span>May 17 stay</span><span>+285 pts</span></div><div class="pr"><span>Bar purchase</span><span>+10 pts</span></div><div class="pb">Redeem points for discount
    </div>`,

  LP2: `<div class="lbl">LP2 · Admin: loyalty program config</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">LOYALTY SETTINGS</span></div><div class="pc"><div class="pr"><span>Points per $1 spent</span><div class="pi" style="width:50px;margin:0">10</div></div><div class="pr"><span>Bonus points for direct booking</span><span>+25%</span></div><div class="psec">Tier thresholds</div><div class="pr"><span>Bronze (0–1,000)</span><span>0% off</span></div><div class="pr"><span>Silver (1,001–5,000)</span><span class="pv">5% off</span></div><div class="pr"><span>Gold (5,001–10,000)</span><span>10% off + late checkout</span></div><div class="pbp">Save program rules
    </div>`,

  LP3: `<div class="lbl">LP3 · Points redemption (checkout)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">REDEEM POINTS</span></div><div class="pc"><div class="pr"><span>Current tab total</span><span>$285</span></div><div class="pr"><span>Points available</span><span>2,450 ($24.50 value)</span></div><div class="counter-row"><span>Points to redeem</span><div class="counter-btns"><div class="c-btn">−</div><span>1,000</span><div class="c-btn">+
    </div>`,

  LP4: `<div class="lbl">LP4 · Guest points history (staff view)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">POINTS LEDGER</span></div><div class="pc"><div><strong>J. Smith</strong> · Member since Jan 2025</div><div class="card"><div class="pr"><span>May 23 · Stay</span><span>+285</span></div><div class="pr"><span>May 22 · Transport</span><span>+20</span></div><div class="pr"><span>May 19 · Redemption</span><span class="tag tag-r">−1,000</span></div><div class="pr"><span>Apr 15 · Booking</span><span>+350</span></div></div><div class="pb">Adjust points manually
    </div>`,

  LR1: `<div class="lbl">REC1 · Guest view: restaurants & tours</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">LOCAL RECOMMENDATIONS</span></div><div class="pc"><div class="card"><div class="flex-between"><span>🍕 The Boma Pizza</span><span class="tag">$$</span></div><div>2.3 km · Open 11am–10pm</div><div class="pbp" style="margin-top:3px">📍 Get directions</div></div><div class="card"><div class="flex-between"><span>🥘 Zambezi Grill</span><span class="tag">$$$</span></div><div>4.1 km · Traditional cuisine</div><div class="pbp">Book a table</div></div><div class="card"><div class="flex-between"><span>🦁 Matobo Hills Tour</span><span class="pv">$85 p.p.</span></div><div>Departs 8am, 5hrs</div><div class="pb">Book transport + tour</div></div><div class="pb">➕ Suggest a place (staff only)
    </div>`,

  LR2: `<div class="lbl">REC2 · Admin: manage listings & pricing</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MANAGE RECOMMENDATIONS</span></div><div class="pc"><div class="card"><div class="flex-between"><span>Zambezi Grill</span><span class="tag tag-b">Edit</span></div><div>Price range: $$$ · Commission: 10%</div></div><div class="card"><div class="flex-between"><span>Airport Shuttle</span><span class="tag tag-b">Edit</span></div><div>Zone 1: $20 · Zone 2: $35 · Zone 3: $60</div></div><div class="pi">+ Add new restaurant / tour / transport</div><div class="pbp">Save all changes
    </div>`,

  MP1: `<div class="lbl">DP1 · Multiple deposit / payment plan</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">PAYMENT PLAN</span><span class="new-badge">MISSING</span></div><div class="pc"><div><strong>Chitate Wedding</strong> · $5,565 total</div><div class="pr"><span>Deposit 1 (May 1)</span><span class="pbs">$1,500 ✓</span></div><div class="pr"><span>Deposit 2 (Jun 15)</span><span class="pv">$1,500</span></div><div class="pr"><span>Deposit 3 (Aug 1)</span><span>$1,282.50</span></div><div class="pr"><span>Balance due</span><span class="pv">$1,282.50</span></div><div class="pi" style="margin-top:4px">+ Add another installment</div><div class="pb pbp">Record partial payment
    </div>`,

  MPR1: `<div class="lbl">MP1 · Multi‑property dashboard</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">ALL PROPERTIES</span></div><div class="pc"><div class="card"><div class="flex-between"><span>🏔 Musasa Hills</span><span class="pv">$14,200</span></div><div>Occupancy: 71%</div></div><div class="card"><div class="flex-between"><span>🌿 Acacia Lodge</span><span class="pv">$8,450</span></div><div>Occupancy: 58%</div></div><div class="pbp">Add new property
    </div>`,

  MT1: `<div class="lbl">MT1 · New ticket with photo</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">REPORT ISSUE</span></div><div class="pc"><div class="pi">Room 4 · Leaking tap</div><div class="psec">Photo evidence</div><div style="background:var(--color-background-secondary);border:0.5px dashed var(--color-border-secondary);border-radius:6px;padding:8px;text-align:center;margin:4px 0"><span style="font-size:16px">📷</span><br><span style="font-size:7px">tap_leak.jpg (2.1 MB)</span><div class="pb" style="margin-top:3px">+ Replace photo</div></div><div class="ci"><div class="chk chkd"></div><span>Block room until fixed</span></div><div class="pbp">Submit ticket with image
    </div>`,

  MT2: `<div class="lbl">MT2 · Ticket detail with image gallery</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">TICKET #M‑042</span></div><div class="pc"><div><strong>Room 4 · Shower leak</strong><br><span style="font-size:7px">Logged May 23 by Grace</span></div><div style="display:flex;gap:3px;margin:5px 0"><div style="background:#e2e8f0;width:40px;height:40px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:12px">📸</div><div style="background:#e2e8f0;width:40px;height:40px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:12px">📸</div></div><div class="pr"><span>Status</span><span class="tag tag-y">In progress</span></div><div class="pb">Add repair completion photo
    </div>`,

  NB1: `<div class="lbl">NB1 · Internal notice board</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">STAFF NOTICE BOARD</span><span class="new-badge">2 unread</span></div><div class="pc"><div class="card"><div class="flex-between"><span>⚠️ Generator maintenance May 26</span><span class="tag tag-y">Urgent</span></div><div>Posted by Admin · 10:30 AM</div><div class="pb">Mark as read</div></div><div class="card"><div class="flex-between"><span>🎉 Staff party Friday 7pm</span><span>Posted by Thabo</span></div><div class="pb">Acknowledge</div></div><div class="pbp">+ Post new announcement
    </div>`,

  NS1: `<div class="lbl">NS1 · No‑show enforcement</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">NO‑SHOW</span><span class="new-badge">MISSING</span></div><div class="pc"><div><strong>J. Smith · Room 1</strong><br><span style="font-size:7px">Check‑in: May 23 (expired)</span></div><div class="ab ae" style="margin:6px 0">Guest did not arrive, no cancellation.</div><div class="pr"><span class="pl">Deposit paid</span><span>$145.00</span></div><div class="pr"><span class="pl">No‑show charge (100%)</span><span class="pv">$145.00</span></div><div class="ci"><div class="chk chkd"></div><span>Mark as no‑show & retain deposit</span></div><div class="ci"><div class="chk"></div><span>Send no‑show notification to guest</span></div><div class="pb pbd" style="margin-top:8px">⏻ Confirm no‑show & release room
    </div>`,

  O1: `<div class="lbl">C1 · Deep clean auto‑trigger alert</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">⚠ DEEP CLEAN REQUIRED</span></div><div class="pc"><div style="text-align:center"><span style="font-size:24px">🧹</span><div><strong>Room 3</strong> · 5 bookings since last deep clean</div><div class="pr"><span class="pl">Last deep clean</span><span>Apr 10</span></div><div class="pr"><span class="pl">Bookings since</span><span class="pv" style="color:#dc2626">5/5</span></div><div class="ab aw">Cannot mark Vacant Clean until deep clean logged</div><div class="pb pbw">Schedule deep clean
    </div>`,

  O10: `<div class="lbl">D3 · Menu engineering board</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MENU ENGINEERING</span></div><div class="pc"><div class="card"><div><strong>Full Breakfast</strong> – popularity 78% · margin 81%</div><span class="tag tag-g">Star</span></div><div class="card"><div><strong>Nachos</strong> – popularity 32% · margin 52%</div><span class="tag tag-y">Review price</span></div><div class="pb">Adjust pricing
    </div>`,

  O11: `<div class="lbl">D4 · Supplier management</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">SUPPLIERS</span></div><div class="pc"><div class="card"><div><strong>Butcher's Co.</strong><br><span style="font-size:7px">lead time: 2d · last order: May 18</span></div><div class="pb">Order now</div></div><div class="pb pbp">+ Add supplier
    </div>`,

  O12: `<div class="lbl">D5 · Purchase order generator</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">PURCHASE ORDER</span></div><div class="pc"><div class="card"><div>Tonic water (24 cans) – $28</div><div>Coffee beans (3 bags) – $45</div><div>Laundry detergent (5kg) – $30</div></div><div class="pb pbp">Export PO (PDF)</div><div class="pb">Send to supplier
    </div>`,

  O13: `<div class="lbl">E3 · Commission report</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">COMMISSIONS</span></div><div class="pc"><div class="pr"><span>Safari Trails (May)</span><span>$187.50</span></div><div class="pr"><span>City Tours (May)</span><span>$92.00</span></div><hr><div class="pr"><span>Total YTD</span><span class="pv">$1,240</span></div><div class="pb">Export report
    </div>`,

  O2: `<div class="lbl">C2 · Linen & asset wear tracking</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">LINEN WEAR</span></div><div class="pc"><div class="card"><div><strong>Room 1</strong></div><div class="pr"><span>Bath sheets (×4)</span><span class="tag tag-y">42 washes</span></div><div class="pr"><span>Duvet cover</span><span class="tag tag-r">61 washes → replace</span></div><div class="pb pbd">Log replacement</div></div><div class="pb">+ Add linen batch
    </div>`,

  O3: `<div class="lbl">D1 · Recipe costing calculator</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">RECIPE COSTING</span></div><div class="pc"><div class="pi">Full English Breakfast ▾</div><div class="pr"><span>Eggs (2)</span><span>$0.40</span></div><div class="pr"><span>Bacon (80g)</span><span>$1.20</span></div><hr><div class="pr"><span>Total cost</span><span class="pv">$2.25</span></div><div class="pr"><span>Menu price</span><span>$12.00</span></div><div class="pr"><span>Margin</span><span class="pbs" style="padding:2px 6px">81%</span>
    </div>`,

  O4: `<div class="lbl">D2 · Daily meal count dashboard</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MEAL COUNTS</span><span class="new-badge">CHEF</span></div><div class="pc"><div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:4px"><div style="background:#f1f5f9; padding:5px; text-align:center">🍳<br>6</div><div>🥗<br>4</div><div>🍽️<br>5</div></div><div class="pr"><span>Vegetarian</span><span>2</span></div><div class="pr"><span>Allergy (nuts)</span><span>1</span></div><div class="pb pbp">Refresh from bookings
    </div>`,

  O5: `<div class="lbl">E1 · Activity desk / listings</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">ACTIVITY DESK</span></div><div class="pc"><div class="card"><div><strong>Matobo Hills Tour</strong><br>Provider: Safari Trails · $85 p.p.</div><div class="pr"><span>Commission</span><span class="pbs">$12.75 (15%)</span></div><div class="pb pbp">Book for guest</div></div><div class="pb">+ Add activity
    </div>`,

  O6: `<div class="lbl">E2 · Book activity for guest</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">BOOK ACTIVITY</span></div><div class="pc"><div><strong>Matobo Hills Tour</strong></div><div class="pi">Room 2 · M. Ndlovu ▾</div><div class="counter-row"><span>Participants</span><div class="counter-btns"><span class="c-btn">−</span><span>2</span><span class="c-btn">+</span></div></div><hr><div class="pr"><span>Total</span><span>$170.00</span></div><div class="pr"><span>Commission</span><span>$25.50</span></div><div class="pb pbp">Post to guest tab
    </div>`,

  O7: `<div class="lbl">C3 · Housekeeping schedule (calendar)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">HK SCHEDULE</span></div><div class="pc"><div class="pr"><span>Today · May 23</span><span class="tag tag-b">2 cleaners</span></div><div class="card"><div><strong>Grace</strong> – Rm 1, Rm 2 (Express)</div><div><strong>Samuel</strong> – Rm 4 (maintenance)</div></div><div class="pb pbp">Assign rooms
    </div>`,

  O8: `<div class="lbl">C4 · Lost & found register</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">LOST & FOUND</span></div><div class="pc"><div class="card"><div><strong>Gold ring</strong> – Rm 2</div><div>Found: May 22 · by Grace</div><div class="pb">Mark claimed</div></div><div class="pb pbp">Log new item
    </div>`,

  O9: `<div class="lbl">C5 · Maintenance history & SLA</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MAINTENANCE LOG</span></div><div class="pc"><div class="card"><div><strong>Rm 4 · Leaking shower</strong></div><div>Logged: May 20 · Resolved: May 21 (6h)</div><span class="tag tag-g">SLA met</span></div><div class="card"><div><strong>Rm 2 · AC not cooling</strong></div><div>Open · 3 days</div><span class="tag tag-r">SLA breach</span>
    </div>`,

  OCM1: `<div class="lbl">CM1 · OTA channel manager</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">CHANNEL MANAGER</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="pi">Booking.com · API key: ••••</div><div class="pi">Expedia · not connected</div><div class="pr"><span>Last sync</span><span>May 23, 08:00</span></div><div class="ci"><div class="chk chkd"></div><span>Auto push rate updates</span></div><div class="ci"><div class="chk chkd"></div><span>Two‑way inventory sync</span></div><div class="pb pbp">Test connection</div><div class="pb">Manual refresh now
    </div>`,

  PL1: `<div class="lbl">POL1 · Visual policy calculator (staff)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">CANCELLATION CALCULATOR</span></div><div class="pc"><div class="pi">Booking total: $450 · Deposit paid: $182.50</div><div class="psec">Days before arrival</div><div class="pr"><span>60+ days</span><span>Full refund minus $25 fee</span></div><div class="pr"><span>30–59 days</span><span class="tag tag-y">Forfeit deposit ($182.50)</span></div><div class="pr"><span>14–29 days</span><span class="tag tag-r">Forfeit 75% ($337.50)</span></div><div class="pr"><span>&lt;14 days or no-show</span><span class="tag tag-r">100% forfeit ($450)</span></div><div class="pb">Apply policy to booking
    </div>`,

  PL2: `<div class="lbl">POL2 · Deposit requirements (admin config)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">DEPOSIT RULES</span></div><div class="pc"><div class="pr"><span>Standard deposit</span><div class="pi" style="width:50px">50%</div></div><div class="pr"><span>Peak season (Dec–Jan)</span><div class="pi" style="width:50px">100%</div></div><div class="pr"><span>Balance due days before arrival</span><div class="pi" style="width:50px">30</div></div><div class="pbp">Save policy
    </div>`,

  PM1: `<div class="lbl">S6 · Role permissions matrix</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">PERMISSIONS</span></div><div class="pc"><div class="card"><div class="pr"><span class="pl">Admin</span><span>Full access</span></div><div class="pr"><span class="pl">Cleaner</span><span>Housekeeping only</span></div><div class="pr"><span class="pl">Driver</span><span>Transit + no finance</span></div><div class="pb pbp">Edit permissions</div></div><div class="ci"><div class="chk chkd"></div><span>Driver can see trip log but not revenue</span>
    </div>`,

  PN1: `<div class="lbl">PUSH1 · Notification center (staff)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">NOTIFICATIONS</span><span class="notification-badge">3</span></div><div class="pc"><div class="card"><div class="flex-between"><span>🏨 Room 1 checked out</span><span>2 min ago</span></div><div class="pb">Assign cleaning</div></div><div class="card"><div class="flex-between"><span>💳 New online booking (M. Ndlovu)</span><span>1 hour ago</span></div><div class="pb">Confirm deposit</div></div><div class="card"><div class="flex-between"><span>⛽ Generator fuel low (72%)</span><span>3 hours ago</span></div><div class="pb">Schedule refuel</div></div><div class="pbp">Mark all as read
    </div>`,

  PN2: `<div class="lbl">PUSH2 · Push settings (admin)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">ALERT RULES</span></div><div class="pc"><div class="ci"><div class="chk chkd"></div><span>Check-out → notify housekeeping</span></div><div class="ci"><div class="chk chkd"></div><span>New online booking → notify front desk</span></div><div class="ci"><div class="chk chkd"></div><span>Generator fuel &lt; 75% → notify manager</span></div><div class="ci"><div class="chk"></div><span>Low stock (par breach) → notify stock manager</span></div><div class="pbp">Save push rules
    </div>`,

  PRC1: `<div class="lbl">PR3 · Room revenue per channel</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">CHANNEL BREAKDOWN</span></div><div class="pc"><div class="pr"><span>Direct bookings</span><span>$2,100</span></div><div class="pr"><span>Online travel agents</span><span>$1,400</span></div><div class="pr"><span>Corporate / events</span><span>$800</span></div><div class="pr"><span>Repeat guests</span><span class="pv">$420</span></div><div class="pb">Set channel commission caps
    </div>`,

  PRF1: `<div class="lbl">PR1 · Room financial profile</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">ROOM 1 · ACACIA SUITE</span></div><div class="pc"><div class="pr"><span>Monthly revenue (May)</span><span class="pv">$1,280</span></div><div class="pr"><span>YTD revenue</span><span>$4,720</span></div><div class="pr"><span>Operating costs (cleaning/linen)</span><span>$240</span></div><div class="pr"><span>Net profit margin</span><span class="pbs">79%</span></div><div class="psec">Budget vs actual</div><div class="slider-row"><span>Budgeted $1,500</span><div class="slider-track"><div class="slider-fill" style="width:85%"></div></div><span>85%</span></div><div class="pbp">View full P&L per room
    </div>`,

  PRL1: `<div class="lbl">PR2 · Room lifecycle & maintenance score</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">ROOM 2 · HEALTH SCORE</span></div><div class="pc"><div class="pr"><span>Last renovation</span><span>Jan 2024</span></div><div class="pr"><span>Deep cleans performed</span><span>8</span></div><div class="pr"><span>Maintenance requests (30d)</span><span class="tag tag-y">2</span></div><div class="pr"><span>Overall health score</span><span class="tag tag-g">87 / 100</span></div><div class="psec">Upcoming maintenance</div><div class="ab aw">⚠ AC filter cleaning due in 14 days</div><div class="pbp">Set refurbishment budget
    </div>`,

  R1: `<div class="lbl">F1 · Shareable guest receipt</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">RECEIPT #INV-0042</span></div><div class="pc"><div style="text-align:center"><strong>Musasa Hills Lodge</strong><br><span style="font-size:7px">May 17–19 · Room 1</span></div><div class="pr"><span>Accommodation (2 nights)</span><span>$240</span></div><div class="pr"><span>Transport</span><span>$20</span></div><hr><div class="ptot"><span>Total paid</span><span>$285</span></div><div class="flex-between" style="gap:6px; margin-top:8px"><div class="pb pbp" style="flex:1">WhatsApp</div><div class="pb" style="flex:1">PDF
    </div>`,

  R2: `<div class="lbl">F2 · Wedding / event invoice</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">EVENT INVOICE</span></div><div class="pc"><div><strong>Chitate Wedding</strong> · Oct 10–11</div><div class="pr"><span>Venue hire</span><span>$1,500</span></div><div class="pr"><span>6 rooms ×2 nights</span><span>$1,440</span></div><div class="pr"><span>F&B package</span><span>$2,625</span></div><hr><div class="pr"><span>Deposit paid (50%)</span><span class="pbs">$2,782.50</span></div><div class="pr"><span>Balance due</span><span class="pv" style="color:#dc2626">$2,782.50</span></div><div class="pb pbp">Send invoice
    </div>`,

  R3: `<div class="lbl">S5 · Database backup manager</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">BACKUPS</span></div><div class="pc"><div class="pb pbp" style="margin-bottom:6px">Run manual backup now</div><div class="card"><div class="flex-between"><span>lodge_2026-05-23.json</span><span class="tag tag-g">OK</span></div><div class="pr"><span class="pl">Size</span><span>142 KB</span></div><div class="pb" style="margin-top:3px">Restore</div></div><div class="card"><div class="flex-between"><span>lodge_2026-05-21.json</span><span class="tag tag-r">CORRUPT</span></div><div class="pb pbd">Delete file
    </div>`,

  R4: `<div class="lbl">F3 · Daily sales summary (Z‑report)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">Z‑REPORT · May 23</span></div><div class="pc"><div class="pr"><span>Accommodation</span><span>$480</span></div><div class="pr"><span>F&B</span><span>$320</span></div><div class="pr"><span>Transport</span><span>$60</span></div><hr><div class="pr"><span>Total revenue</span><span class="pv">$860</span></div><div class="pr"><span>Card</span><span>$700</span></div><div class="pr"><span>Cash</span><span>$160</span></div><div class="pb">Close & lock day
    </div>`,

  R5: `<div class="lbl">F4 · Monthly financial report</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MAY 2026 SUMMARY</span></div><div class="pc"><div class="pr"><span>Gross revenue</span><span>$14,200</span></div><div class="pr"><span>Occupancy</span><span>71%</span></div><div class="pr"><span>Operating expenses</span><span>$6,800</span></div><div class="pr"><span>Net profit</span><span class="pbs">$7,400</span></div><div class="pb">Export full P&L
    </div>`,

  R6: `<div class="lbl">F5 · Batch invoice export</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">BATCH EXPORT</span></div><div class="pc"><div class="ci"><div class="chk chkd"></div><span>INV-0042 (J. Smith) $285</span></div><div class="ci"><div class="chk"></div><span>EVT-001 (Wedding) $5,565</span></div><div class="pb pbp">Export selected as PDF
    </div>`,

  RM1: `<div class="lbl">RM1 · Room move / upgrade</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">MOVE ROOM</span><span class="new-badge">MISSING</span></div><div class="pc"><div><strong>M. Ndlovu</strong><br><span style="font-size:7px">Current: Room 2 · Luxury Double</span></div><div class="psec" style="margin-top:4px">Target room</div><div class="pi" style="display:flex;justify-content:space-between"><span>Room 1 · Acacia Suite</span><span>+$30/night</span></div><div class="ab ai" style="font-size:7px">Upgrade fee: $90 for 3 nights</div><div class="pr"><span class="pl">Original total</span><span>$360</span></div><div class="pr"><span class="pl">New total</span><span class="pv">$450</span></div><div class="ci"><div class="chk chkd"></div><span>Adjust guest tab automatically</span></div><div class="pb pbp">Confirm move & update records
    </div>`,

  RMS1: `<div class="lbl">RMS1 · Demand forecasting engine</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">DEMAND FORECAST</span></div><div class="pc"><div class="card"><div>📅 Next 30 days</div><div class="pr"><span>Expected occupancy</span><span class="pv">73%</span></div><div class="pr"><span>RevPAR prediction</span><span>$104</span></div><div class="pr"><span>ADR prediction</span><span>$142</span></div></div><div class="psec">Recommendation</div><div class="ab ai">Increase base rate by $8 for Jun 10–20 (high demand)</div><div class="pbp">Apply recommendation
    </div>`,

  RMS2: `<div class="lbl">RMS2 · Competitor rate intelligence</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">COMPETITOR WATCH</span></div><div class="pc"><div class="pr"><span>Lodge A (3km)</span><span>$135</span></div><div class="pr"><span>Lodge B (5km)</span><span>$110</span></div><div class="pr"><span>Our rate</span><span class="pv">$120</span></div><div class="pr"><span>Position</span><span class="tag tag-b">Mid‑premium</span></div><div class="pb">Adjust to match best price</div><div class="pbp">Set minimum acceptable rate
    </div>`,

  RMS3: `<div class="lbl">RMS3 · Yield optimization dashboard</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">YIELD MGMT</span></div><div class="pc"><div class="pr"><span>Today's potential revenue</span><span>$860</span></div><div class="pr"><span>Forecast vs actual</span><span class="tag tag-g">+3%</span></div><div class="slider-row"><span>Price elasticity</span><div class="slider-track"><div class="slider-fill" style="width:65%"></div></div><span>0.65</span></div><div class="pb">Run scenario planner</div><div class="pbp">Optimize rates for next week
    </div>`,

  S1: `<div class="lbl">S1 · Global settings hub</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">ADMIN SETTINGS</span><span class="new-badge">NEW</span></div><div class="pc"><div class="psec">Property</div><div class="card"><div class="pr"><span class="pl">Lodge name & logo</span><span>›</span></div><div class="pr"><span class="pl">Room names & types</span><span>›</span></div><div class="pr"><span class="pl">Room base photos</span><span>›</span></div></div><div class="psec">Staff & access</div><div class="card"><div class="pr"><span class="pl">Manage staff accounts</span><span>›</span></div><div class="pr"><span class="pl">Role permissions</span><span>›</span></div><div class="pr"><span class="pl">Audit trail</span><span>›</span></div></div><div class="pb pbp">Save global config
    </div>`,

  S2: `<div class="lbl">S2 · Room config editor</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span style="color:var(--color-text-info)">‹ Back</span><span class="pht">ROOM CONFIG</span></div><div class="pc"><div class="card"><div style="font-weight:500; margin-bottom:4px">Room 1 · The Acacia Suite</div><div class="pi">Display name: Acacia Suite</div><div class="pi" style="margin-top:3px">Type: Luxury Double ▾</div><div class="pi" style="margin-top:3px">📷 room_1.jpg (tap to replace)</div></div><div class="card"><div style="font-weight:500">Room 2 · Msasa Hideaway</div><div class="pi">Msasa Hideaway</div><div class="pi">Luxury Double</div></div><div class="pb pbp">Save all changes
    </div>`,

  S3: `<div class="lbl">S3 · Staff accounts + roles</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">STAFF ACCOUNTS</span></div><div class="pc"><div class="pb pbp" style="margin-bottom:6px">+ Add staff member</div><div class="card"><div class="flex-between"><span><strong>S. Moyo</strong><br><span style="font-size:7px">Driver · PIN: ••••</span></span><span class="tag tag-b">Driver</span></div><div class="flex-between" style="gap:6px; margin-top:4px"><div class="pb" style="margin:0; flex:1">Edit</div><div class="pb pbd" style="margin:0; flex:1">Remove
    </div>`,

  S4: `<div class="lbl">G1 · WhatsApp bridge config</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">WHATSAPP BRIDGE</span></div><div class="pc"><div class="pi">API key: SK••••••</div><div class="pi">Sender: +263 77 000 0000</div><div class="ci"><div class="chk chkd"></div><span>Auto send deposit confirmation</span></div><div class="ci"><div class="chk chkd"></div><span>Pre‑arrival link (48h)</span></div><div class="pb pbp">Save & test
    </div>`,

  S5: `<div class="lbl">G2 · Notification log</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">NOTIFICATION LOG</span></div><div class="pc"><div class="card"><div class="flex-between"><span>Booking confirmation</span><span class="tag tag-g">SENT</span></div><div>To: M. Ndlovu · May 23 10:15</div></div><div class="card"><div class="flex-between"><span>Gate access code</span><span class="tag tag-r">FAILED</span></div><div>Invalid number · <span class="pb" style="display:inline-block; width:auto">Retry</span>
    </div>`,

  S6: `<div class="lbl">S4 · Audit trail (staff actions)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">AUDIT TRAIL</span></div><div class="pc"><div class="card"><div><strong>Price changed: $120 → $135</strong></div><div class="pr"><span class="pl">Staff</span><span>Thabo (Admin)</span></div><div class="pr"><span class="pl">Time</span><span>May 23 · 09:04</span></div></div><div class="card"><div><strong>Room 1 marked clean</strong></div><div class="pr"><span class="pl">Staff</span><span>Grace (Cleaner)</span></div><div class="pr"><span class="pl">Time</span><span>May 23 · 08:47</span></div></div><div class="pb">Export logs (CSV)
    </div>`,

  SK1: `<div class="lbl">STK1 · Sunday stocktake matrix</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">STOCKTAKE</span></div><div class="pc"><div class="card"><div class="flex-between"><span>Premium African Gin</span><span class="tag tag-r">Below par</span></div><div class="pr"><span>Expected: 12</span><span>Par: 15</span></div><div class="counter-control" style="display:flex;gap:4px;margin-top:4px"><button class="c-btn">−</button><span class="pv">9</span><button class="c-btn">+</button></div></div><div class="card"><div class="flex-between"><span>Luxury bed sheets</span><span class="tag tag-g">OK</span></div><div class="pr"><span>Counted: 24</span><span>Par: 24</span></div></div><div class="pbp">Save & generate shopping list</div><div class="pb">View deficits → purchase order
    </div>`,

  SP1: `<div class="lbl">SP1 · Parts stock & reorder alerts</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">SPARE PARTS</span></div><div class="pc"><div class="card"><div class="flex-between"><span>Shower cartridge (model X)</span><span class="tag tag-y">2 left</span></div><div>Reorder at 1</div></div><div class="card"><div class="flex-between"><span>LED bulb (warm white)</span><span class="tag tag-r">0 left</span></div><div class="pbd">Order now</div></div><div class="card"><div class="flex-between"><span>Air filter (AC unit)</span><span class="tag tag-g">6 left</span></div></div><div class="pb">Link to purchase order
    </div>`,

  SS1: `<div class="lbl">SS1 · Weekly roster (manager view)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">STAFF ROSTER</span><span class="new-badge">NEW</span></div><div class="pc"><div class="psec">Week of May 24–30</div><div class="card"><div><strong>Grace (Cleaner)</strong><br>Mon–Wed: Rooms 1,2,3 · Thu–Fri: Rooms 4,5,6</div><div class="pb">Swap shift</div></div><div class="card"><div><strong>Samuel (Driver)</strong><br>Mon 8–4, Tue 12–8, Wed off, Thu 8–4, Fri 12–8</div><div class="pb">Request time off</div></div><div class="pbp">+ Assign new shift
    </div>`,

  SS2: `<div class="lbl">SS2 · Shift swap approval (manager)</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">PENDING REQUESTS</span></div><div class="pc"><div class="card"><div><strong>Samuel ↔ Thabo</strong><br>May 26: Samuel wants PM, Thabo AM</div><div class="flex-between" style="margin-top:4px"><div class="pbp" style="flex:1;margin:0 2px 0 0">Approve</div><div class="pbd" style="flex:1;margin:0">Reject
    </div>`,

  TX1: `<div class="lbl">TX1 · Tax & levy settings</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">TAX CONFIG</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="card"><div class="pr"><span>VAT (Zimbabwe)</span><div class="pi" style="width:60px;margin:0;text-align:center">15%</div></div><div class="pr"><span>Tourism levy</span><div class="pi" style="width:60px;margin:0;text-align:center">2%</div></div><div class="pr"><span>Service charge</span><div class="pi" style="width:60px;margin:0;text-align:center">10%
    </div>`,

  WL1: `<div class="lbl">WL1 · Waitlist manager</div>
    <div class="phone">
<div class="ps"><span>9:41</span><span><span class="sdot dg"></span></span></div><div class="ph"><span class="pht">WAITLIST</span><span class="new-badge">MISSING</span></div><div class="pc"><div class="card"><div class="flex-between"><span><strong>S. Khumalo</strong><br><span style="font-size:7px">2 guests · Jun 10–12</span></span><span class="tag tag-b">#1</span></div><div class="pb" style="margin-top:3px">Notify on availability</div></div><div class="card"><div><strong>L. Moyo</strong><br><span style="font-size:7px">1 guest · Jun 11–13</span><span class="tag tag-b" style="margin-left:6px">#2</span></div><div class="pb">Add to waitlist</div></div><div class="pbp">+ Add guest to waitlist
    </div>`,
};

export default wf;
