const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

// ID mapping rules: first matching prefix wins
// Format: { match: regex, id: targetId, note: '...' }
const idRules = [
  // ── File 1 & 2: S1-S6 handling ──
  // File 1: S1=Settings, S2=Room, S3=Staff, S4=WhatsApp, S5=NotifLog, S6=Audit
  // File 2: S1=Settings, S2=Room, S3=Staff, S4=Audit, S5=DBBackup, S6=Permissions
  { match: /^S1 · /, id: 'S1' },
  { match: /^S2 · /, id: 'S2' },
  { match: /^S3 · /, id: 'S3' },
  // File1 S4 (WhatsApp) → keep as S4 (overwritten from file2 G1 later)
  // File2 S4 (Audit trail) → S6 (file1's S6 is already Audit trail)
  { match: /^S4 · /, id: 'S4', file2Remap: 'S6' },
  // File1 S5 (Notif log) → keep as S5 (overwritten from file2 G2 later)
  // File2 S5 (DB backup) → R3 (file1's R3 is already DB backup)
  { match: /^S5 · /, id: 'S5', file2Remap: 'R3' },
  // File2 S6 (Permissions) → new ID PM1
  { match: /^S6 · /, id: 'PM1' },

  // ── File 1 Group B (Guest) → GU1-GU3 ──
  { match: /^GU1 · /, id: 'GU1' },
  { match: /^GU2 · /, id: 'GU2' },
  // File 1 G3 is "G3 · Pre-arrival responses viewer (staff side)"
  { match: /^G3 · Pre.?arrival/i, id: 'GU3' },

  // ── File 2 Group B (Guest) → GU1-GU5 ──
  { match: /^G1 · Guest search/, id: 'GU1' },
  { match: /^G2 · Guest profile/, id: 'GU2' },
  { match: /^G3 · Pre‑arrival/i, id: 'GU3' },
  { match: /^G4 · Guest violation/i, id: 'GU4' },
  { match: /^G5 · Guest blacklist/i, id: 'GU5' },

  // ── File 1 Group C (Ops) O1-O6 ──
  // These get replaced by File 2 C1/D1/E1 etc.
  { match: /^O1 · /, id: 'O1' },
  { match: /^O2 · /, id: 'O2' },
  { match: /^O3 · /, id: 'O3' },
  { match: /^O4 · /, id: 'O4' },
  { match: /^O5 · /, id: 'O5' },
  { match: /^O6 · /, id: 'O6' },

  // ── File 1 Group D (Receipts) R1-R3 ──
  { match: /^R1 · /, id: 'R1' },
  { match: /^R2 · /, id: 'R2' },
  { match: /^R3 · /, id: 'R3' },

  // ── File 2 Group C (Housekeeping) → O1,O2,O7-O9 ──
  { match: /^C1 · Deep clean/, id: 'O1' },
  { match: /^C2 · Linen/, id: 'O2' },
  { match: /^C3 · Housekeeping schedule/, id: 'O7' },
  { match: /^C4 · Lost/, id: 'O8' },
  { match: /^C5 · Maintenance/, id: 'O9' },

  // ── File 2 Group D (Kitchen) → O3,O4,O10-O12 ──
  { match: /^D1 · Recipe/, id: 'O3' },
  { match: /^D2 · Daily meal/, id: 'O4' },
  { match: /^D3 · Menu engineering/, id: 'O10' },
  { match: /^D4 · Supplier/, id: 'O11' },
  { match: /^D5 · Purchase/, id: 'O12' },

  // ── File 2 Group E (Activities) → O5,O6,O13 ──
  { match: /^E1 · Activity desk/, id: 'O5' },
  { match: /^E2 · Book activity/, id: 'O6' },
  { match: /^E3 · Commission/, id: 'O13' },

  // ── File 2 Group F (Finance) → R1-R6 ──
  { match: /^F1 · Shareable/, id: 'R1' },
  { match: /^F2 · Wedding/, id: 'R2' },
  { match: /^F3 · Daily sales/, id: 'R4' },
  { match: /^F4 · Monthly/, id: 'R5' },
  { match: /^F5 · Batch/, id: 'R6' },

  // ── File 2 Group G (Comms) → S4, S5, CM3, CM4
  // G1 (WhatsApp) → S4 (file1's WhatsApp config)
  // G2 (Notif log) → S5 (file1's notification log)
  // G3, G4 → CM3, CM4
  { match: /^G1 · WhatsApp/, id: 'S4' },
  { match: /^G2 · Notification/, id: 'S5' },
  { match: /^G3 · Manual/, id: 'CM3' },
  { match: /^G4 · Template/, id: 'CM4' },

  // ── File 2 Group H (Analytics) ──
  { match: /^H1 · Occupancy/, id: 'H1' },
  { match: /^H2 · Revenue by channel/, id: 'H2' },
  { match: /^H3 · Housekeeping efficiency/, id: 'H3' },
  { match: /^H4 · Inventory/, id: 'H4' },
  { match: /^H5 · Staff activity/, id: 'H5' },

  // ── File 2 Group I (Edge cases) ──
  { match: /^I1 · Offline/, id: 'I1' },
  { match: /^I2 · Session/, id: 'I2' },
  { match: /^I3 · Printer/, id: 'I3' },
  { match: /^I4 · Low storage/, id: 'I4' },
  { match: /^I5 · Role switch/, id: 'I5' },

  // ── File 2 Group J (Data) ──
  { match: /^J1 · Data import/, id: 'J1' },
  { match: /^J2 · Export guest/, id: 'J2' },
  { match: /^J3 · Offline sync/, id: 'J3' },

  // ── File 3 (still_missing_wireframes.html) ──
  { match: /^NS1/, id: 'NS1' },
  { match: /^RM1/, id: 'RM1' },
  { match: /^FS1/, id: 'FS1' },
  { match: /^DP1 · Multiple deposit/, id: 'MP1' },
  { match: /^TX1/, id: 'TX1' },
  { match: /^CM1 · OTA/, id: 'OCM1' },
  { match: /^GP1/, id: 'GP1' },
  { match: /^WL1/, id: 'WL1' },
  { match: /^BM1/, id: 'BM1' },
  { match: /^HK1 · Assign/, id: 'AS1' },
  { match: /^BK1/, id: 'BR1' },
  { match: /^AP1/, id: 'AP1' },
  { match: /^INT1 · API/, id: 'IW1' },
  { match: /^INT2 · Accounting/, id: 'IA1' },

  // ── File 4 (still_missing_wireframes2.html) ──
  { match: /^DP1 · Rule engine/, id: 'DPR1' },
  { match: /^DP2 · Seasonal/, id: 'DS1' },
  { match: /^PR1 · Room financial/, id: 'PRF1' },
  { match: /^PR2 · Room lifecycle/, id: 'PRL1' },
  { match: /^PR3 · Room revenue/, id: 'PRC1' },
  { match: /^RMS1 · Demand/, id: 'RMS1' },
  { match: /^RMS2 · Competitor/, id: 'RMS2' },
  { match: /^RMS3 · Yield/, id: 'RMS3' },
  { match: /^MT1 · New ticket/, id: 'MT1' },
  { match: /^MT2 · Ticket detail/, id: 'MT2' },
  { match: /^HK‑OFF1/, id: 'HO1' },
  { match: /^HK‑OFF2/, id: 'HO2' },
  { match: /^HK‑OFF3/, id: 'HO3' },
  { match: /^LP1 · Loyalty dashboard/, id: 'LP1' },
  { match: /^LP2 · Admin/, id: 'LP2' },
  { match: /^LP3 · Points redemption/, id: 'LP3' },
  { match: /^LP4 · Guest points/, id: 'LP4' },
  { match: /^MP1 · Multi‑property/, id: 'MPR1' },
  { match: /^INT1 · RMS/, id: 'IR1' },

  // ── File 5 (still_missing_wireframes3.html) ──
  { match: /^GQ1/, id: 'GQ1' },
  { match: /^GQ2/, id: 'GQ2' },
  { match: /^GQ3/, id: 'GQ3' },
  { match: /^GQ4/, id: 'GQ4' },
  { match: /^GQ5/, id: 'GQ5' },
  { match: /^GQ6/, id: 'GQ6' },
  { match: /^MAP1/, id: 'GM1' },
  { match: /^MAP2/, id: 'GM2' },

  // ── File 6 (still_missing_wireframes4_gallery_sections.html) ──
  { match: /^GAL1/, id: 'GA1' },
  { match: /^GAL2/, id: 'GA2' },
  { match: /^GAL3/, id: 'GA3' },
  { match: /^GAL4/, id: 'GA4' },
  { match: /^GAL5/, id: 'GA5' },
  { match: /^GAL6/, id: 'GA6' },
  { match: /^GAL7/, id: 'GA7' },
  { match: /^GAL8/, id: 'GA8' },

  // ── File 7 (still_missing_wireframes5.html) ──
  { match: /^REC1 · Guest view/i, id: 'LR1' },
  { match: /^REC2 · Admin/i, id: 'LR2' },
  { match: /^SS1 · Weekly/, id: 'SS1' },
  { match: /^SS2 · Shift/, id: 'SS2' },
  { match: /^GB1 · Create group/, id: 'GB1' },
  { match: /^GB2 · Per[‑-]guest/, id: 'GB2' },
  { match: /^CAL1/, id: 'CL1' },
  { match: /^DGD1/, id: 'DG1' },
  { match: /^KPI1/, id: 'KP1' },
  { match: /^SP1/, id: 'SP1' },
  { match: /^DOC1/, id: 'DC1' },
  { match: /^DOC2/, id: 'DC2' },
  { match: /^PUSH1/, id: 'PN1' },
  { match: /^PUSH2/, id: 'PN2' },
  { match: /^POL1/, id: 'PL1' },
  { match: /^POL2/, id: 'PL2' },
  { match: /^STK1/, id: 'SK1' },
  { match: /^NB1/, id: 'NB1' },
];

const htmlFiles = [
  'musasa_missing_wireframes.html',
  'musasa_missing_wireframes_2.html',
  'musasa_still_missing_wireframes.html',
  'musasa_still_missing_wireframes2.html',
  'musasa_still_missing_wireframes3.html',
  'musasa_still_missing_wireframes4_gallery_sections.html',
  'musasa_still_missing_wireframes5.html',
];

// Track: which file this HTML file is (0-indexed in htmlFiles order)
// File 1 is index 0, File 2 is index 1, etc.
const IS_FILE1 = 0;
const IS_FILE2 = 1;

const wfData = {};

function extractWireframes(html, filename, fileIndex) {
  // Find all .lbl + .phone pairs
  const re = /<div class="lbl">([\s\S]*?)<\/div>\s*<div class="phone">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/g;
  let match;
  let count = 0;
  let changed = 0;
  let added = 0;

  while ((match = re.exec(html)) !== null) {
    const labelText = match[1].trim();
    let phoneContent = match[2].trim();

    // Determine state ID
    let stateId = null;
    let matchedRule = null;
    for (const rule of idRules) {
      if (rule.match.test(labelText)) {
        // For file 2 Group A S4/S5/S6, apply remapping
        if (fileIndex === IS_FILE2 && rule.file2Remap) {
          // Check if this is from file 2 by looking at the filename
          if (filename.includes('missing_wireframes_2')) {
            stateId = rule.file2Remap;
          } else {
            stateId = rule.id;
          }
        } else {
          stateId = rule.id;
        }
        matchedRule = rule;
        break;
      }
    }

    if (!stateId) {
      console.warn(`  ⚠ No rule for: "${labelText}"`);
      continue;
    }

    const fullHtml = `<div class="lbl">${labelText}</div>\n    <div class="phone">\n${phoneContent}\n    </div>`;

    const wasPresent = wfData[stateId] !== undefined;
    wfData[stateId] = {
      html: fullHtml,
      label: labelText,
      file: filename,
    };

    if (wasPresent) {
      changed++;
    } else {
      added++;
    }
    count++;
  }

  console.log(`  ${count} found (${changed} updated, ${added} new)`);
  return { count, changed, added };
}

console.log('=== Extracting wireframes ===\n');

let totalFound = 0;
let totalChanged = 0;
let totalAdded = 0;

for (let i = 0; i < htmlFiles.length; i++) {
  const filePath = path.join(root, htmlFiles[i]);
  if (!fs.existsSync(filePath)) {
    console.warn(`  ${htmlFiles[i]}: NOT FOUND`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf-8');
  console.log(`--- ${htmlFiles[i]} ---`);
  const result = extractWireframes(html, htmlFiles[i], i);
  totalFound += result.count;
  totalChanged += result.changed;
  totalAdded += result.added;
}

console.log(`\n=== Summary ===`);
console.log(`${totalFound} total (${totalAdded} new, ${totalChanged} updated)`);

const ids = Object.keys(wfData).sort();
console.log(`\nStates: ${ids.length}`);
console.log(`IDs: ${ids.join(', ')}`);

// Count "Original" vs "Missing" vs other module states
const missingModuleIds = [
  'S1','S2','S3','S4','S5','S6',
  'GU1','GU2','GU3','GU4','GU5',
  'O1','O2','O3','O4','O5','O6','O7','O8','O9','O10','O11','O12','O13',
  'R1','R2','R3','R4','R5','R6',
  'PM1','CM3','CM4',
  'H1','H2','H3','H4','H5',
  'I1','I2','I3','I4','I5',
  'J1','J2','J3',
  'NS1','RM1','FS1','MP1','TX1','OCM1','GP1','WL1','BM1','AS1','BR1','AP1','IW1','IA1',
  'DPR1','DS1','PRF1','PRL1','PRC1','RMS1','RMS2','RMS3','MT1','MT2','HO1','HO2','HO3',
  'LP1','LP2','LP3','LP4','MPR1','IR1',
  'GQ1','GQ2','GQ3','GQ4','GQ5','GQ6','GM1','GM2',
  'GA1','GA2','GA3','GA4','GA5','GA6','GA7','GA8',
  'LR1','LR2','SS1','SS2','GB1','GB2','CL1','DG1','KP1','SP1','DC1','DC2','PN1','PN2',
  'PL1','PL2','SK1','NB1',
];
const inMissing = ids.filter(id => missingModuleIds.includes(id));
const otherIds = ids.filter(id => !missingModuleIds.includes(id));
console.log(`Missing module states: ${inMissing.length}`);
if (otherIds.length) console.log(`Other module updates: ${otherIds.join(', ')}`);

// === GENERATE wireframeData.js ===
let output = `// Wireframe HTML strings extracted from all 7 musasa_missing_wireframes*.html files
// Auto-generated — File 1: S1-S6,GU1-GU3,O1-O6,R1-R3
// File 2: 46 states (A-J)
// File 3: 14 critical states
// File 4: 19 advanced states
// File 5: 8 quest/map states
// File 6: 8 gallery states
// File 7: 18 complete-feature states

const wf = {\n`;

for (const id of ids) {
  const entry = wfData[id];
  const escapedHtml = entry.html
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');

  output += `
  ${id}: \`${escapedHtml}\`,
`;
}

output += `};

export default wf;
`;

const outPath = path.join(root, 'src', 'data', 'wireframeData.js');
fs.writeFileSync(outPath, output, 'utf-8');
console.log(`\nWritten: ${outPath}`);
console.log(`Size: ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB`);

// === GENERATE appMap.js update guide ===
console.log(`\n=== APP MAP UPDATE GUIDE ===`);
console.log(`\n--- stateGroups.missing ---`);
// Split into chunks for readability
const chunks = [];
for (let i = 0; i < inMissing.length; i += 10) {
  chunks.push(inMissing.slice(i, i + 10).map(id => `'${id}'`).join(', '));
}
console.log(`  missing: [${chunks.join(',\n    ')}]`);

console.log(`\n--- stateLabels (new/changed) ---`);
for (const id of ids) {
  const entry = wfData[id];
  let shortLabel = entry.label.replace(/^[A-Z0-9]+[-–]?[A-Z0-9]*\s*·\s*/, '');
  shortLabel = shortLabel.replace(/\(.*?\)/g, '').trim();
  if (shortLabel.length > 45) shortLabel = shortLabel.substring(0, 45) + '…';
  console.log(`  '${id}': '${shortLabel}',`);
}

console.log(`\n--- stateAccess (all admin) ---`);
for (const id of ids) {
  console.log(`  '${id}': ['admin'],`);
}

console.log(`\nDone.`);
