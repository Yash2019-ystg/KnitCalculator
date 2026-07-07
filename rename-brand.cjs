const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace brand name
  content = content.replace(/StitchScale/g, 'GaugeScale');
  // Replace domain/lower case variations
  content = content.replace(/stitchscale/g, 'gaugescale');
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Updated ' + path.basename(filePath));
}

// 1. Astro Pages
const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.astro'));
files.forEach(f => replaceInFile(path.join(pagesDir, f)));

// 2. Public files
const publicFiles = ['sitemap.xml', 'robots.txt'];
publicFiles.forEach(f => replaceInFile(path.join(__dirname, 'public', f)));

console.log('Brand name successfully updated to GaugeScale.');
