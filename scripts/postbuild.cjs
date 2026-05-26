const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const distHtml = path.join(root, 'dist', 'index.html');
const rootHtml = path.join(root, 'index.html');

if (!fs.existsSync(distHtml)) {
  console.error('dist/index.html not found. Run `npm run build` first.');
  process.exit(1);
}

const content = fs.readFileSync(distHtml, 'utf-8');

// Extract the hashed JS filename: <script ... src="./assets/index-XXXXX.js">
const jsMatch = content.match(/src="\.\/assets\/(index-[^"]+\.js)"/);
const jsHash = jsMatch ? jsMatch[1] : null;

if (!jsHash) {
  console.error('Could not find hashed JS filename in dist/index.html');
  process.exit(1);
}

// Build the root index.html — no redirect, no dev script, all paths prefixed with ./dist/
const rootHtmlContent = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>Musasa Hills — Boutique Lodge in Matobo Hills, Zimbabwe</title>
    <meta name="description" content="Musasa Hills Lodge operations and guest experience app." />
    <meta name="theme-color" content="#2A5D3A" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <link rel="icon" type="image/x-icon" href="./dist/favicon.ico" />
    <link rel="icon" type="image/png" sizes="32x32" href="./dist/favicon-32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="./dist/favicon-16.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="./dist/apple-touch-icon.png" />
    <link rel="manifest" href="./dist/manifest.webmanifest" />
    <meta property="og:image" content="./dist/logo-512.png" />
    <script defer src="./dist/assets/${jsHash}"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`;

fs.writeFileSync(rootHtml, rootHtmlContent, 'utf-8');
console.log(`✓ Updated root index.html with hash: ${jsHash}`);
