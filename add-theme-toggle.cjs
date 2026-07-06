const fs = require('fs');
const path = require('path');

const files = [
  'index.astro',
  'how-to-measure-gauge.astro',
  'crochet-gauge.astro',
  'pattern-size-calculator.astro',
  'yarn-substitution.astro'
].map(f => path.join(__dirname, 'src', 'pages', f));

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  // Add the toggle button
  if (!content.includes('theme-toggle-wrapper')) {
    content = content.replace(
      /(<header class="site-header">[\s\S]*?<div class="container">)/,
      `$1
      <div class="theme-toggle-wrapper">
        <button id="theme-toggle" class="theme-toggle-btn" aria-label="Toggle Dark Mode">
          <span class="sun">☀️</span>
          <span class="moon">🌙</span>
        </button>
      </div>`
    );
    changed = true;
  }

  // Add the init script
  if (!content.includes('theme-init')) {
    const script = `
  <script is:inline id="theme-init">
    (function() {
      const root = document.documentElement;
      const themeBtn = document.getElementById('theme-toggle');
      
      // Load saved theme or fallback to system preference
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');
      
      root.setAttribute('data-theme', initialTheme);

      if(themeBtn) {
        themeBtn.addEventListener('click', () => {
          const current = root.getAttribute('data-theme');
          const next = current === 'dark' ? 'light' : 'dark';
          root.setAttribute('data-theme', next);
          localStorage.setItem('theme', next);
        });
      }
    })();
  </script>
</body>`;
    content = content.replace(/<\/body>/, script);
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated ' + file);
  }
});
