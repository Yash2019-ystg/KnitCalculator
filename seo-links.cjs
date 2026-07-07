const fs = require('fs');
const path = require('path');

// Helper to inject HTML right after <main class="container">
function injectLinks(filename, html) {
  const filePath = path.join(__dirname, 'src', 'pages', filename);
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Clean up any old href="/" that should point to gauge-calculator (except in nav or index.astro)
  if (filename !== 'index.astro') {
    content = content.replace(/href="\/"([^>]*>)\s*Gauge Calculator/gi, 'href="/gauge-calculator"$1Gauge Calculator');
    content = content.replace(/href="\/"([^>]*>)\s*Use Pattern Scaler/gi, 'href="/gauge-calculator"$1Use Pattern Scaler');
    content = content.replace(/href="\/"([^>]*>)\s*Calculate My Gauge/gi, 'href="/gauge-calculator"$1Calculate My Gauge');
    content = content.replace(/href="\/"([^>]*>)\s*Open Full Calculator/gi, 'href="/gauge-calculator"$1Open Full Calculator');
  }

  // Inject the specific SEO links
  if (!content.includes('intro-seo-links')) {
    content = content.replace(/(<main class="container">)/, `$1\n    ${html}`);
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
}

// 1. gauge-calculator
injectLinks('gauge-calculator.astro', 
  `<p class="intro-seo-links" style="margin-bottom: 24px; font-size: 14px; color: var(--text-muted);">
      If you are unsure of your numbers, learn <a href="/how-to-measure-gauge" style="color: var(--primary);">how to measure your gauge</a> first. If you're swapping yarns, our <a href="/yarn-substitution" style="color: var(--primary);">yarn substitution calculator</a> can help.
    </p>`
);

// 2. yarn-substitution
injectLinks('yarn-substitution.astro',
  `<p class="intro-seo-links" style="margin-bottom: 24px; font-size: 14px; color: var(--text-muted);">
      Explore our other <a href="/" style="color: var(--primary);">knitting tools</a>, including the <a href="/gauge-calculator" style="color: var(--primary);">gauge calculator</a> to scale your next project.
    </p>`
);

// 3. crochet-gauge
injectLinks('crochet-gauge.astro',
  `<p class="intro-seo-links" style="margin-bottom: 24px; font-size: 14px; color: var(--text-muted);">
      Unsure of your numbers? Read our guide on <a href="/how-to-measure-gauge" style="color: var(--primary);">how to measure crochet gauge</a>, or return to <a href="/" style="color: var(--primary);">all tools</a>.
    </p>`
);

// 4. pattern-size-calculator
injectLinks('pattern-size-calculator.astro',
  `<p class="intro-seo-links" style="margin-bottom: 24px; font-size: 14px; color: var(--text-muted);">
      For stitch counts, use our <a href="/gauge-calculator" style="color: var(--primary);">gauge calculator</a>. Unsure about your numbers? Learn <a href="/how-to-measure-gauge" style="color: var(--primary);">how to measure your gauge</a>.
    </p>`
);

// 5. how-to-measure-gauge
// Link to / (knitting tools), /gauge-calculator (already exists), /crochet-gauge (already exists), /yarn-substitution (already exists), /pattern-size-calculator (already exists).
// We just need to ensure the link to `/` exists and is correct. We'll inject one at the top.
injectLinks('how-to-measure-gauge.astro',
  `<p class="intro-seo-links" style="margin-bottom: 24px; font-size: 14px; color: var(--text-muted);">
      Welcome to the beginner guide. When you're ready, explore our free <a href="/" style="color: var(--primary);">knitting tools</a> to calculate your next project.
    </p>`
);

console.log("Internal links injected.");
