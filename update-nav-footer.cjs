const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'pages');

// The new footer links HTML
const newFooterLinks = `© 2025 GaugeScale
        <span class="sep">·</span>
        <a href="/privacy-policy">Privacy Policy</a>
        <span class="sep">·</span>
        <a href="/terms-and-conditions">Terms & Conditions</a>
        <span class="sep">·</span>
        <a href="/about">About</a>
        <span class="sep">·</span>
        <a href="/contact">Contact</a>`;

// The new header links for index.astro
const topInfoNav = `<nav class="info-nav" style="display: flex; justify-content: center; gap: 16px; margin-top: 16px; font-size: 13px;">
        <a href="/about" style="color: var(--text-muted); text-decoration: none;">About</a>
        <a href="/contact" style="color: var(--text-muted); text-decoration: none;">Contact</a>
        <a href="/terms-and-conditions" style="color: var(--text-muted); text-decoration: none;">Terms</a>
        <a href="/privacy-policy" style="color: var(--text-muted); text-decoration: none;">Privacy</a>
      </nav>`;

fs.readdirSync(dir).filter(f=>f.endsWith('.astro')).forEach(f => {
  let content = fs.readFileSync(path.join(dir, f), 'utf8');
  
  // Replace the footer links
  // The old footer usually has: © 2025 GaugeScale \n <span class="sep">·</span> \n <a href="/privacy-policy">...
  content = content.replace(/© 2025 GaugeScale[\s\S]*?(?=<\/p>)/, newFooterLinks);

  // If it's index.astro, inject the new nav into the header
  if (f === 'index.astro') {
    if (!content.includes('class="info-nav"')) {
      content = content.replace(/(<p>Knitting & Crochet Pattern Tools<\/p>\s*)<\/div>\s*<\/header>/, `$1${topInfoNav}\n    </div>\n  </header>`);
    }
  }

  fs.writeFileSync(path.join(dir, f), content, 'utf8');
});

console.log('Updated headers and footers');
