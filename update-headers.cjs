const fs = require('fs');
const path = require('path');

const cssAdd = `
/* ================================================================
   NAVIGATION & TOOL TITLE
   ================================================================ */
.main-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin: 28px 0 24px;
}
.nav-link {
  padding: 10px 20px;
  border-radius: 24px;
  background: var(--callout-bg);
  color: var(--text-muted) !important;
  text-decoration: none !important;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid var(--card-border);
  transition: all 0.3s ease;
}
.nav-link:hover {
  background: rgba(16, 185, 129, 0.1);
  color: var(--primary) !important;
  border-color: var(--primary);
  transform: translateY(-2px);
}
.nav-link.active {
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  color: #fff !important;
  border-color: var(--primary);
  box-shadow: 0 4px 12px var(--primary-glow);
}

.tool-title {
  font-size: 26px !important;
  font-weight: 600 !important;
  color: var(--header-text) !important;
  margin-top: 10px;
  margin-bottom: 6px;
  letter-spacing: -0.5px;
}
`;

fs.appendFileSync(path.join(__dirname, 'public', 'theme.css'), cssAdd);

const pages = [
  { file: 'index.astro', id: 'index', title: 'Knitting Gauge Converter', desc: 'Convert knitting pattern stitch counts instantly.' },
  { file: 'crochet-gauge.astro', id: 'crochet', title: 'Crochet Gauge Converter', desc: 'Scale crochet patterns and adjust hook sizes.' },
  { file: 'pattern-size-calculator.astro', id: 'calc', title: 'Pattern Size Calculator', desc: 'Calculate physical measurements from your stitch counts.' },
  { file: 'yarn-substitution.astro', id: 'yarn', title: 'Yarn Substitution Calculator', desc: 'Estimate yardage requirements when swapping yarn weights.' },
  { file: 'how-to-measure-gauge.astro', id: 'guide', title: 'How to Measure Gauge', desc: 'Essential guides for accurate swatching and adjustments.' }
];

const getNavHTML = (activeId) => `
      <nav class="main-nav">
        <a href="/" class="nav-link ${activeId === 'index' ? 'active' : ''}">Knitting</a>
        <a href="/crochet-gauge" class="nav-link ${activeId === 'crochet' ? 'active' : ''}">Crochet</a>
        <a href="/pattern-size-calculator" class="nav-link ${activeId === 'calc' ? 'active' : ''}">Size Calc</a>
        <a href="/yarn-substitution" class="nav-link ${activeId === 'yarn' ? 'active' : ''}">Yarn Sub</a>
        <a href="/how-to-measure-gauge" class="nav-link ${activeId === 'guide' ? 'active' : ''}">Guides</a>
      </nav>
`;

pages.forEach(p => {
  const filePath = path.join(__dirname, 'src', 'pages', p.file);
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');

  // We want to replace the inside of `<header class="site-header"><div class="container">...</div></header>`
  // Or just replace the old h1, p, theme-toggle-wrapper block.
  // The header looks like:
  /*
  <header class="site-header">
    <div class="container">
      <div class="theme-toggle-wrapper">
        <button id="theme-toggle" class="theme-toggle-btn" aria-label="Toggle Dark Mode">
          <span class="sun">☀️</span>
          <span class="moon">🌙</span>
        </button>
      </div>
      <h1>StitchScale</h1>
      <p>Knitting &amp; Crochet Pattern Tools</p>
    </div>
  </header>
  */
  // Note: the order might be different depending on where I injected the wrapper.
  
  // A safer regex replacement: replace everything inside `<header class="site-header"> ... </header>`
  const newHeader = `<header class="site-header">
    <div class="container">
      <div class="theme-toggle-wrapper">
        <button id="theme-toggle" class="theme-toggle-btn" aria-label="Toggle Dark Mode">
          <span class="sun">☀️</span>
          <span class="moon">🌙</span>
        </button>
      </div>
      
      <h1>StitchScale</h1>
      ${getNavHTML(p.id)}
      
      <h2 class="tool-title">${p.title}</h2>
      <p>${p.desc}</p>
    </div>
  </header>`;

  content = content.replace(/<header class="site-header">[\s\S]*?<\/header>/, newHeader);
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Headers updated successfully.');
