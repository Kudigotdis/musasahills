const fs = require('fs');
const path = require('path');

const src = path.resolve(__dirname, '..', 'assets', 'images', 'rooms');
const dest = path.resolve(__dirname, '..', 'src', 'data');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}
ensureDir(dest);

let manifest = [];
if (fs.existsSync(src)) {
  const files = fs.readdirSync(src).filter(f => {
    const ext = path.extname(f).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'].includes(ext);
  });
  manifest = files.map((f, i) => ({
    id: 'g' + (i + 1),
    file: f,
    caption: ''
  }));
}

const jsContent = 'export default ' + JSON.stringify(manifest, null, 2) + ';\n';
fs.writeFileSync(path.join(dest, 'galleryManifest.js'), jsContent, 'utf-8');
console.log(`✓ Gallery manifest: ${manifest.length} files -> src/data/galleryManifest.js`);
