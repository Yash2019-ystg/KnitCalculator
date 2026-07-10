const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.astro'));

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('STITCHSCALE')) {
    content = content.replace(/STITCHSCALE/g, 'GAUGESCALE');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed: ' + file);
  }
}
console.log('Done fixing brand references');
