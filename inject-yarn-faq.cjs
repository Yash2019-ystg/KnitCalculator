const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'yarn-substitution.astro');
let content = fs.readFileSync(filePath, 'utf8');

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you calculate yarn substitution?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To calculate yarn substitution, first find the total yardage the pattern requires (yards per skein × number of skeins). Divide that total by the yardage per skein of your substitute yarn, then round up to the nearest whole number. Add a 10% buffer for swatching and mistakes. A yarn substitution calculator handles this math automatically once you enter both yarns' details."
      }
    },
    {
      "@type": "Question",
      "name": "Can you substitute a different weight of yarn?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Substituting a different yarn weight is possible but requires gauge adjustment. If you go up a weight (e.g. DK instead of sport), your gauge will be looser and you'll need fewer stitches — use a gauge calculator to recalculate the pattern. Going more than one weight apart (e.g. lace to worsted) is not recommended — the finished fabric will look and feel completely different from the intended design."
      }
    },
    {
      "@type": "Question",
      "name": "Does fiber content matter when substituting yarn?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes — fiber content affects how a yarn behaves, not just how it looks. Wool is elastic and forgiving of small gauge differences. Cotton and linen have no stretch, so they will sag if substituted directly for wool without gauge compensation. Always substitute within similar fiber families if you want the garment to drape and fit exactly as the designer intended."
      }
    },
    {
      "@type": "Question",
      "name": "What is the most important rule of yarn substitution?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The golden rule of yarn substitution is matching the yardage-to-weight ratio. If two yarns have exactly the same number of yards per 100 grams, they will almost always knit up to the exact same gauge and drape, even if they are different brands."
      }
    },
    {
      "@type": "Question",
      "name": "Do I still need to swatch if I use a substitute yarn?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. Even if a yarn substitution calculator says your substitute is a 100% match, different dyes and manufacturing processes can alter tension. A gauge swatch is the only way to prove the substitute yarn behaves identically to the original in your own hands."
      }
    },
    {
      "@type": "Question",
      "name": "How do you substitute yarn for a blanket pattern?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Blanket patterns are the easiest to substitute because gauge is rarely critical. You can substitute almost any yarn you want. The only things that will change are the final dimensions of the blanket and the total yardage required, both of which can be quickly estimated using a yarn substitution calculator."
      }
    }
  ]
};

// 1. Inject the FAQ schema into the head
if (content.includes('</head>')) {
  const faqScript = `\n  <script type="application/ld+json">\n${JSON.stringify(faqSchema, null, 2)}\n  </script>`;
  content = content.replace(/<\/head>/, `${faqScript}\n</head>`);
}

// 2. Inject the visual section before </main>
const faqHtml = `
    <!-- ============================================================
         CARD 3 — FAQ SECTION
         ============================================================ -->
    <section class="card" id="faq-card" style="margin-top: 40px; margin-bottom: 40px;">
      <div class="card-header">
        <h2 class="card-title">
          <div class="card-icon">?</div>
          Frequently Asked Questions
        </h2>
      </div>
      <p class="card-subtitle">Common questions about substituting yarn in knitting and crochet patterns</p>
      
      <div class="faq-list">
        ${faqSchema.mainEntity.map(q => `
        <div class="faq-item" style="border-bottom: 1px solid var(--table-border); padding: 16px 0;">
          <h3 style="font-size: 16px; font-weight: 600; color: var(--text-main); margin-bottom: 8px;">${q.name}</h3>
          <p style="font-size: 14px; color: var(--text-muted); line-height: 1.6;">${q.acceptedAnswer.text}</p>
        </div>
        `).join('')}
      </div>
    </section>
`;

content = content.replace(/(<\/main>)/, `${faqHtml}\n  $1`);

fs.writeFileSync(filePath, content, 'utf8');
console.log("FAQ injected into yarn-substitution.astro");
