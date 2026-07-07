const fs = require('fs');
const path = require('path');

const pages = {
  '404.astro': {
    title: 'Page Not Found | GaugeScale',
    h1: '404 - Page Not Found',
    content: `
      <div style="text-align: center; margin-top: 48px; margin-bottom: 48px;">
        <div style="font-size: 64px; margin-bottom: 24px;">🧶</div>
        <p style="margin-bottom: 24px; font-size: 18px;">Oops! Looks like your stitches slipped off the needle.</p>
        <p style="margin-bottom: 32px; color: var(--text-muted);">We couldn't find the page you're looking for. It might have been moved, renamed, or doesn't exist.</p>
        <a href="/" style="display: inline-block; background: var(--primary); color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">Return to All Tools</a>
      </div>
    `
  },
  '500.astro': {
    title: 'Server Error | GaugeScale',
    h1: '500 - Server Error',
    content: `
      <div style="text-align: center; margin-top: 48px; margin-bottom: 48px;">
        <div style="font-size: 64px; margin-bottom: 24px;">🧶</div>
        <p style="margin-bottom: 24px; font-size: 18px;">Well, this is an unexpected tangle.</p>
        <p style="margin-bottom: 32px; color: var(--text-muted);">Something went wrong on our end. Please try again later or return to the homepage.</p>
        <a href="/" style="display: inline-block; background: var(--primary); color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">Return to All Tools</a>
      </div>
    `
  }
};

const indexContent = fs.readFileSync(path.join(__dirname, 'src', 'pages', 'index.astro'), 'utf8');

// Extract the <head> section up to </head> from index.astro
const headMatch = indexContent.match(/<head>[\s\S]*?<\/head>/);
let baseHead = headMatch ? headMatch[0] : '<head></head>';

// Extract the script at the bottom
const scriptMatch = indexContent.match(/<script is:inline id="theme-init">[\s\S]*?<\/script>/);
let baseScript = scriptMatch ? scriptMatch[0] : '';

// Helper to create the page
for (const [filename, data] of Object.entries(pages)) {
  let head = baseHead.replace(/<title>.*?<\/title>/, `<title>${data.title}</title>`);
  head = head.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="An error occurred on GaugeScale.">`);
  head = head.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${data.title}">`);
  head = head.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="https://www.gaugescale.com/${filename.replace('.astro', '')}">`);
  
  // Remove schema
  head = head.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');

  const html = `---
// ${data.h1} Page
---
<!DOCTYPE html>
<html lang="en">
${head}
<body>

  <!-- HEADER -->
  <header class="site-header" style="padding: 24px 0;">
    <div class="container">
      <div class="theme-toggle-wrapper">
        <button id="theme-toggle" class="theme-toggle-btn" aria-label="Toggle Dark Mode">
          <span class="sun">☀️</span>
          <span class="moon">🌙</span>
        </button>
      </div>
      <div class="site-title-h1" style="font-size: 24px; margin-bottom: 16px;"><a href="/" style="text-decoration: none; color: inherit;">GaugeScale</a></div>
      <nav class="main-nav" style="justify-content: center; margin-top: 0; margin-bottom: 0;">
        <a href="/gauge-calculator" class="nav-link">Knitting</a>
        <a href="/crochet-gauge" class="nav-link">Crochet</a>
        <a href="/pattern-size-calculator" class="nav-link">Size Calc</a>
        <a href="/yarn-substitution" class="nav-link">Yarn Sub</a>
        <a href="/how-to-measure-gauge" class="nav-link">Guides</a>
      </nav>
    </div>
  </header>

  <main class="container" style="max-width: 680px; padding-top: 40px; padding-bottom: 60px;">
    <h1 style="font-size: 32px; font-weight: 700; color: var(--primary); margin-bottom: 32px; text-align: center;">${data.h1}</h1>
    <div class="content" style="color: var(--text-main); line-height: 1.7; font-size: 16px;">
      ${data.content}
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p class="footer-quote">Made for knitters and crocheters who like clean tools and honest math.</p>
      <p class="footer-links">
        © 2025 GaugeScale
        <span class="sep">·</span>
        <a href="/privacy-policy">Privacy Policy</a>
        <span class="sep">·</span>
        <a href="/terms-and-conditions">Terms & Conditions</a>
        <span class="sep">·</span>
        <a href="/about">About</a>
        <span class="sep">·</span>
        <a href="/contact">Contact</a>
      </p>
    </div>
  </footer>

  ${baseScript}
</body>
</html>
`;

  fs.writeFileSync(path.join(__dirname, 'src', 'pages', filename), html, 'utf8');
}
console.log('Created error pages 404.astro and 500.astro');
