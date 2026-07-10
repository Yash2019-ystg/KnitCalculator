const fs = require('fs');
const path = require('path');

const faviconBlock = `
  <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="shortcut icon" href="/favicon.ico" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <meta name="apple-mobile-web-app-title" content="GaugeScale" />
  <link rel="manifest" href="/site.webmanifest" />
`;

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.astro'));

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (!content.includes('favicon-96x96.png')) {
    content = content.replace('</head>', `${faviconBlock}</head>`);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Added favicon to: ' + file);
  } else {
    console.log('Favicon already in: ' + file);
  }
}
console.log('Done injecting favicons');
