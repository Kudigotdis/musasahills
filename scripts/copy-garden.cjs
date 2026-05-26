const fs = require('fs');
const path = require('path');

const src = path.resolve(__dirname, '..', 'assets', 'images', 'garden');
const dest = path.resolve(__dirname, '..', 'src', 'data');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}
ensureDir(dest);

let manifest = [];
if (fs.existsSync(src)) {
  const files = fs.readdirSync(src).filter(f => {
    const ext = path.extname(f).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.mp4', '.webm', '.mov'].includes(ext);
  });
  manifest = files.map((f, i) => ({
    id: 'gdn' + (i + 1),
    file: f,
    type: ['.mp4', '.webm', '.mov'].includes(path.extname(f).toLowerCase()) ? 'video' : 'image'
  }));
}

const jsContent = 'export default ' + JSON.stringify(manifest, null, 2) + ';\n';
fs.writeFileSync(path.join(dest, 'gardenManifest.js'), jsContent, 'utf-8');
console.log(`✓ Garden manifest: ${manifest.length} files -> src/data/gardenManifest.js`);
