const fs = require('fs');
const path = require('path');

const pages = [
  'gauge-calculator.astro',
  'crochet-gauge.astro',
  'pattern-size-calculator.astro',
  'yarn-substitution.astro'
];

const dir = path.join(__dirname, 'src', 'pages');

pages.forEach(page => {
  const content = fs.readFileSync(path.join(dir, page), 'utf8');
  const seoMatch = content.match(/<section class="card" id="seo-content"[^>]*>([\s\S]*?)<\/section>/i);
  
  if (seoMatch) {
    const rawHtml = seoMatch[1];
    // Strip HTML tags
    const textOnly = rawHtml.replace(/<[^>]+>/g, ' ');
    // Count words (splitting by whitespace)
    const wordCount = textOnly.trim().split(/\s+/).filter(w => w.length > 0).length;
    console.log(`${page}: ${wordCount} words`);
  } else {
    console.log(`${page}: SEO section not found`);
  }
});
