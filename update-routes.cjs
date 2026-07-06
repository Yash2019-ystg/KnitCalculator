const fs = require('fs');
const path = require('path');

const files = [
  'gauge-calculator.astro',
  'how-to-measure-gauge.astro',
  'crochet-gauge.astro',
  'pattern-size-calculator.astro',
  'yarn-substitution.astro'
].map(f => path.join(__dirname, 'src', 'pages', f));

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');
  
  // Update the href for the Knitting link in the nav
  content = content.replace(/<a href="\/" class="nav-link([^"]*)">Knitting<\/a>/, '<a href="/gauge-calculator" class="nav-link$1">Knitting</a>');
  
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated routes in ' + path.basename(file));
});
