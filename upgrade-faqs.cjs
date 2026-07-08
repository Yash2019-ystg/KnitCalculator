const fs = require('fs');
const path = require('path');

const cssToAdd = `
/* ============================================================
   FAQ ACCORDION STYLES
   ============================================================ */
.faq-section {
  /* Inherits card styles */
}

.faq-list {
  display: flex;
  flex-direction: column;
}

.faq-item {
  border-bottom: 1px solid var(--table-border);
}

.faq-item:last-child {
  border-bottom: none;
}

.faq-question {
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 16px 0;
  font-size: 15px;
  font-weight: 500;
  color: var(--text-main);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-question:hover {
  color: var(--primary);
}

.faq-question[aria-expanded="true"] {
  color: var(--primary);
  border-left: 3px solid var(--primary);
  padding-left: 12px;
}

.faq-chevron {
  transition: transform 0.2s ease;
  font-size: 18px;
  color: var(--text-muted);
}

.faq-question[aria-expanded="true"] .faq-chevron {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 0 16px 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-muted);
}
.faq-question[aria-expanded="true"] + .faq-answer {
  padding: 12px 0 16px 15px;
}
`;

const themePath = path.join(__dirname, 'public', 'theme.css');
let themeContent = fs.readFileSync(themePath, 'utf8');
if (!themeContent.includes('FAQ ACCORDION STYLES')) {
  themeContent += '\n' + cssToAdd;
  fs.writeFileSync(themePath, themeContent, 'utf8');
  console.log("Updated theme.css with FAQ Accordion styles (adapted for dark mode variables).");
}

const pagesToUpdate = [
  'gauge-calculator.astro',
  'crochet-gauge.astro',
  'pattern-size-calculator.astro',
  'yarn-substitution.astro'
];

const jsToAdd = `
<script is:inline>
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        
        // Close all
        document.querySelectorAll('.faq-question').forEach(b => {
          b.setAttribute('aria-expanded', 'false');
          b.nextElementSibling.setAttribute('hidden', '');
        });
        
        // Open the clicked one if it wasn't already open
        if (!isOpen) {
          btn.setAttribute('aria-expanded', 'true');
          btn.nextElementSibling.removeAttribute('hidden');
        }
      });
    });
  });
</script>
`;

for (const page of pagesToUpdate) {
  const filePath = path.join(__dirname, 'src', 'pages', page);
  let content = fs.readFileSync(filePath, 'utf8');
  
  const scripts = content.match(/<script type="application\/ld\+json">\s*({[\s\S]*?})\s*<\/script>/g);
  if (!scripts) {
    console.log(`Could not find any JSON-LD in ${page}, skipping...`);
    continue;
  }
  
  let schema;
  for (const scriptStr of scripts) {
    if (scriptStr.includes('"FAQPage"')) {
      const match = scriptStr.match(/<script type="application\/ld\+json">\s*({[\s\S]*?})\s*<\/script>/);
      try {
        schema = JSON.parse(match[1]);
      } catch(e) {
        console.log(`Failed to parse schema in ${page}: ${e}`);
      }
      break;
    }
  }

  if (!schema || !schema.mainEntity) {
    console.log(`Could not extract FAQPage schema in ${page}, skipping...`);
    continue;
  }
  
  // 2. Build the new accordion HTML
  const accordionHtml = `
      <div class="faq-list">
        ${schema.mainEntity.map(q => `
        <div class="faq-item">
          <button class="faq-question" aria-expanded="false">
            ${q.name}
            <span class="faq-chevron">▾</span>
          </button>
          <div class="faq-answer" hidden>
            <p>${q.acceptedAnswer.text}</p>
          </div>
        </div>
        `).join('')}
      </div>
  `;
  
  // Replace the old faq-list div with the new one
  content = content.replace(/<div class="faq-list">[\s\S]*?<\/div>\s*<\/section>/, `${accordionHtml.trim()}\n    </section>`);
  
  // Change the <section> to include class="faq-section" if not present
  content = content.replace(/<section class="card" id="faq-card"/, '<section class="card faq-section" id="faq-card"');
  
  // Inject the JS script tag at the end of the file if not already present
  if (!content.includes('.faq-question')) {
    content += '\n' + jsToAdd;
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Upgraded FAQ to accordion in ${page}`);
}
