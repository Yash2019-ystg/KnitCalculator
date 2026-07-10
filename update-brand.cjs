const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.astro'));

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace plain text version
  content = content.replace(
    /<div class="site-title-h1">GaugeScale<\/div>/g, 
    '<div class="site-title-h1"><a href="/">GaugeScale</a></div>'
  );

  // Replace version with inline styles (e.g., from 404.astro)
  content = content.replace(
    /<div class="site-title-h1" style="[^"]*"><a href="\/" style="[^"]*">GaugeScale<\/a><\/div>/g,
    '<div class="site-title-h1"><a href="/">GaugeScale</a></div>'
  );

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Updated brand link in: ' + file);
}
