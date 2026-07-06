const fs = require('fs');
const path = require('path');

const files = [
  'index.astro',
  'gauge-calculator.astro',
  'how-to-measure-gauge.astro',
  'crochet-gauge.astro',
  'pattern-size-calculator.astro',
  'yarn-substitution.astro'
].map(f => path.join(__dirname, 'src', 'pages', f));

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');

  // Replace text colors
  content = content.replace(/color:\s*#(1A1A1A|333333|333|444444|444|555555|555)/gi, 'color: var(--text-main)');
  content = content.replace(/color:\s*#(666666|666|888888|888|999999|999|BBB)/gi, 'color: var(--text-muted)');
  
  // Replace borders
  content = content.replace(/border(-[a-z]+)?:\s*([^;]+)#(E0E0E0|F0F0F0|CCC|D4D4D0)/gi, 'border$1: $2var(--table-border)');
  content = content.replace(/border-color:\s*#(E0E0E0|F0F0F0|CCC|D4D4D0)/gi, 'border-color: var(--table-border)');
  
  // Replace backgrounds
  content = content.replace(/background(-color)?:\s*#(FAFAF8|FFFFFF|fff)/gi, 'background$1: var(--card-bg)');
  content = content.replace(/background(-color)?:\s*#(F5F5F5|F8FBF8|F4FAF7|FEF3E2|FFF8E1|FFF5F5|E0F4F1|EAF3DE|EDE8F5)/gi, 'background$1: var(--callout-bg)');
  
  // Replace primary greens
  content = content.replace(/color:\s*#2D6A4F/gi, 'color: var(--primary)');
  content = content.replace(/background(-color)?:\s*#2D6A4F/gi, 'background$1: var(--primary)');
  content = content.replace(/border(-color)?:\s*([^;]+)?#2D6A4F/gi, 'border$1: $2var(--primary)');
  
  // Replace inline style="color: #..." or style="background: #..."
  content = content.replace(/style="([^"]*?)color:\s*#(1A1A1A|333|444|555)([^"]*?)"/gi, 'style="$1color: var(--text-main);$3"');
  content = content.replace(/style="([^"]*?)color:\s*#(666|888|999)([^"]*?)"/gi, 'style="$1color: var(--text-muted);$3"');
  content = content.replace(/style="([^"]*?)background(-color)?:\s*#(FFF5F5|FFF8E1|F8FBF8|F4FAF7)([^"]*?)"/gi, 'style="$1background: var(--callout-bg);$4"');
  
  // Ensure the primary green in style blocks goes to var(--primary)
  content = content.replace(/style="([^"]*?)color:\s*#2D6A4F([^"]*?)"/gi, 'style="$1color: var(--primary);$2"');
  
  fs.writeFileSync(file, content, 'utf8');
});
console.log('Cleaned up hardcoded colors in all astro files.');
