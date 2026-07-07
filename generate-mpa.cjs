const fs = require('fs');
const path = require('path');

const pages = {
  'privacy-policy.astro': {
    title: 'Privacy Policy | GaugeScale',
    h1: 'Privacy Policy',
    content: `
      <p style="margin-bottom: 16px;">At GaugeScale, we take your privacy seriously. We believe that simple tools shouldn't require complex data tracking.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Information We Collect</h2>
      <p style="margin-bottom: 16px;">We do not collect any personally identifiable information. We do not require you to create an account, provide an email address, or log in to use any of our calculators.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Local Storage</h2>
      <p style="margin-bottom: 16px;">Our tools may use your browser's local storage to save your preferences (such as your chosen gauge preset or Dark Mode preference). This data remains entirely on your device and is never transmitted to our servers.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Analytics</h2>
      <p style="margin-bottom: 16px;">We may use basic, privacy-respecting analytics to understand how many people visit our site and which tools are most popular. This data is fully anonymized and cannot be traced back to individual users.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Changes to This Policy</h2>
      <p style="margin-bottom: 16px;">We reserve the right to update this privacy policy at any time. Any changes will be reflected on this page.</p>
    `
  },
  'terms-and-conditions.astro': {
    title: 'Terms & Conditions | GaugeScale',
    h1: 'Terms & Conditions',
    content: `
      <p style="margin-bottom: 16px;">Welcome to GaugeScale. By accessing and using this website, you agree to comply with the following terms and conditions.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Use of Tools</h2>
      <p style="margin-bottom: 16px;">GaugeScale provides knitting and crochet calculators for personal, non-commercial use. While we strive for accuracy, the results provided by these tools are mathematical estimates and should be used as a guide.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Accuracy of Information</h2>
      <p style="margin-bottom: 16px;">We make no warranties regarding the absolute precision or reliability of the calculators. Always verify your gauge and measurements physically before starting a large project.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Intellectual Property</h2>
      <p style="margin-bottom: 16px;">The content, layout, design, and code of GaugeScale are owned by us. You may not scrape, copy, or reproduce the calculators for use on other websites.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Limitation of Liability</h2>
      <p style="margin-bottom: 16px;">GaugeScale shall not be held liable for any direct or indirect damages, ruined projects, or wasted yarn resulting from the use of our calculators.</p>
    `
  },
  'about.astro': {
    title: 'About Us | GaugeScale',
    h1: 'About GaugeScale',
    content: `
      <p style="margin-bottom: 16px;">GaugeScale was built out of a simple frustration: doing complex math for knitting and crochet patterns shouldn't require logging in, watching ads, or paying for a premium subscription.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Our Mission</h2>
      <p style="margin-bottom: 16px;">We believe in providing clean, instant, and honest mathematical tools for the crafting community. Whether you are trying to scale a vintage pattern, substitute an discontinued yarn, or just convert a gauge swatch, our calculators are designed to give you the answer immediately.</p>
      
      <h2 style="margin-top: 32px; margin-bottom: 16px;">Built for Crafters</h2>
      <p style="margin-bottom: 16px;">Our tools are built with mobile users in mind, making it easy to double-check a calculation while sitting at your local yarn store or relaxing on the couch with your latest project.</p>
    `
  },
  'contact.astro': {
    title: 'Contact Us | GaugeScale',
    h1: 'Contact Us',
    content: `
      <p style="margin-bottom: 16px;">Have a suggestion for a new calculator? Found a bug? Or just want to say hello?</p>
      
      <p style="margin-bottom: 16px;">We'd love to hear from you. We are always looking for ways to improve our tools to better serve the knitting and crochet community.</p>
      
      <div style="background: var(--callout-bg); padding: 24px; border-radius: 12px; margin-top: 32px; border-left: 4px solid var(--primary);">
        <h3 style="margin-bottom: 8px;">Email Us</h3>
        <p style="color: var(--text-muted);">You can reach us at <a href="mailto:hello@gaugescale.com" style="color: var(--primary); font-weight: 500;">hello@gaugescale.com</a></p>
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
  head = head.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="Read the ${data.h1.toLowerCase()} for GaugeScale, your source for free knitting and crochet tools.">`);
  head = head.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${data.title}">`);
  head = head.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="https://www.gaugescale.com/${filename.replace('.astro', '')}">`);
  
  // Remove schema or replace it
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
    <h1 style="font-size: 32px; font-weight: 700; color: var(--primary); margin-bottom: 32px;">${data.h1}</h1>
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
console.log('Created MPA info pages');
