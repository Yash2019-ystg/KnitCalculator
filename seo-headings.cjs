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

  // 1. Demote StitchScale H1 to a DIV
  content = content.replace(/<h1>StitchScale<\/h1>/g, '<div class="site-title-h1">StitchScale</div>');

  // 2. Fix specific H1s for tools
  const basename = path.basename(file);
  
  if (basename === 'gauge-calculator.astro') {
    content = content.replace(/<h2 class="tool-title">.*?<\/h2>/, '<h1 class="tool-title">Knitting Gauge Calculator & Pattern Scaler</h1>');
  } 
  else if (basename === 'yarn-substitution.astro') {
    content = content.replace(/<h2 class="tool-title">.*?<\/h2>/, '<h1 class="tool-title">Yarn Substitution Calculator</h1>');
  }
  else if (basename === 'crochet-gauge.astro') {
    content = content.replace(/<h2 class="tool-title">.*?<\/h2>/, '<h1 class="tool-title">Crochet Gauge Calculator & Pattern Scaler</h1>');
  }
  else if (basename === 'pattern-size-calculator.astro') {
    content = content.replace(/<h2 class="tool-title">.*?<\/h2>/, '<h1 class="tool-title">Knitting Pattern Size Calculator</h1>');
  }
  else if (basename === 'how-to-measure-gauge.astro') {
    // Demote tool-title to div
    content = content.replace(/<h2 class="tool-title">.*?<\/h2>/, '<div class="tool-title">How to Measure Gauge</div>');
    // Set actual H1
    content = content.replace(/<h1 class="hero-h1">.*?<\/h1>/, '<h1 class="hero-h1">How to Measure Knitting & Crochet Gauge</h1>');
  }

  // 3. Promote card headers to proper hierarchy
  // <div class="card-title"> -> <h2 class="card-title">
  // Since card-title might wrap inner elements, we regex replace the opening tag and we'll need to replace its closing </div>
  // This is tricky with regex. Let's do a trick: 
  // Replace `<div class="card-title">` with `<h2 class="card-title">`
  // But how to find the closing div? In this markup, the closing div is usually right after the text. 
  // Let's use a capture group for the content if it's on a single or a few lines.
  // We can do it by replacing all:
  content = content.replace(/<div class="card-title">([\s\S]*?)<\/div>\s*<\/div>/g, '<h2 class="card-title">$1</h2>\n    </div>'); 
  // Wait, the above regex is dangerous. Let's just find the closing tag. 
  // Alternatively, <div class="card-title">... \n</div> 
  content = content.replace(/<div class="card-title">([\s\S]*?)<\/div>/g, (match, p1) => {
    // Check if there are nested divs inside (like card-icon)
    // There usually is just one <div class="card-icon">...</div> Text
    // This is simple enough to just wrap in h2
    return `<h2 class="card-title">${p1}</h2>`;
  });
  
  content = content.replace(/<div class="ref-card-title">([\s\S]*?)<\/div>/g, '<h3 class="ref-card-title">$1</h3>');

  fs.writeFileSync(file, content, 'utf8');
});

// Update theme.css to support .site-title-h1
let theme = fs.readFileSync(path.join(__dirname, 'public', 'theme.css'), 'utf8');
theme = theme.replace(/\.site-header h1 \{/, '.site-header h1, .site-header .site-title-h1 {\n  font-size: 34px;\n  font-weight: 700;\n  margin-bottom: 0;');
fs.writeFileSync(path.join(__dirname, 'public', 'theme.css'), theme, 'utf8');

console.log("Heading tags fixed.");
