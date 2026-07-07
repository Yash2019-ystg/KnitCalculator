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

let filesFixed = 0;

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');

  // Fix broken H2 card titles
  // Matches: <h2 class="card-title"> ... <div class="card-icon">...</h2> ... </div>
  const h2Regex = /<h2 class="card-title">([\s\S]*?)<\/h2>([\s\S]*?)<\/div>/g;
  content = content.replace(h2Regex, (match, p1, p2) => {
    // Check if the matched portion actually looks like the broken pattern
    // The broken pattern has an unclosed <div inside p1, and the closing </div> is missing
    if (p1.includes('<div') && !p1.includes('</div')) {
      return `<h2 class="card-title">${p1}</div>${p2}</h2>`;
    }
    // If it doesn't match the broken signature, return the original (this shouldn't happen based on the regex if we are careful, but better safe)
    return match;
  });

  // Fix broken H3 ref card titles
  const h3Regex = /<h3 class="ref-card-title">([\s\S]*?)<\/h3>([\s\S]*?)<\/div>/g;
  content = content.replace(h3Regex, (match, p1, p2) => {
    if (p1.includes('<div') && !p1.includes('</div')) {
      return `<h3 class="ref-card-title">${p1}</div>${p2}</h3>`;
    }
    return match;
  });

  fs.writeFileSync(file, content, 'utf8');
  filesFixed++;
});

console.log(`Processed ${filesFixed} files and repaired JSX tag errors.`);
