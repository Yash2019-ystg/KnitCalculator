const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'yarn-substitution.astro');
let content = fs.readFileSync(filePath, 'utf8');

const updatedFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you calculate yarn substitution?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To calculate yarn substitution, first find the total yardage the pattern requires (yards per skein multiplied by number of skeins). Divide that total by the yardage per skein of your substitute yarn, then round up to the nearest whole number. Add a 10% buffer for swatching and mistakes. A yarn substitution calculator handles this math automatically once you enter both yarns' details."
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
        "text": "Yes — fiber content affects how a yarn behaves, not just how it looks. Wool is elastic and forgiving of small gauge differences. Cotton and linen have zero stretch memory, meaning every half-stitch of gauge error becomes permanent in the finished fabric. Swapping an elastic fiber for an inelastic one (or vice versa) can dramatically change how a garment fits and drapes over time, even at matching gauge."
      }
    },
    {
      "@type": "Question",
      "name": "How do I find a good yarn substitute?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The best yarn substitute matches three things: yarn weight, fiber content group, and gauge. Start with the same weight category (DK for DK, worsted for worsted). Then check fiber behavior — wool substitutes best with other animal fibers, cotton substitutes with other plant fibers. Finally swatch with your substitute and confirm your gauge matches before buying all your yarn."
      }
    },
    {
      "@type": "Question",
      "name": "How much substitute yarn do I need to buy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Multiply the pattern's yards per skein by the number of skeins called for to get total yardage needed. Divide by your substitute yarn's yards per skein, then round up. Always add at least 10% extra as a buffer — more (15%) for colorwork, cables, or large garments. If you're substituting a fiber with different elasticity add a 15% buffer to account for different yarn consumption."
      }
    },
    {
      "@type": "Question",
      "name": "What is the safest yarn substitution?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The safest substitution is same weight, same fiber family, similar twist and ply structure. For example, substituting one DK-weight merino wool for another DK-weight merino wool from a different brand. The more variables you change — weight, fiber, structure, texture — the more likely you are to get unexpected results in gauge, drape, and finished appearance. Always swatch, even for same-weight substitutions."
      }
    }
  ]
};

// Replace old schema
content = content.replace(/<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema\.org",\s*"@type": "FAQPage"[\s\S]*?<\/script>/, `
  <script type="application/ld+json">
${JSON.stringify(updatedFaqSchema, null, 2)}
  </script>`);

// Replace the visual section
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
        ${updatedFaqSchema.mainEntity.map(q => `
        <div class="faq-item" style="border-bottom: 1px solid var(--table-border); padding: 16px 0;">
          <h3 style="font-size: 16px; font-weight: 600; color: var(--text-main); margin-bottom: 8px;">${q.name}</h3>
          <p style="font-size: 14px; color: var(--text-muted); line-height: 1.6;">${q.acceptedAnswer.text}</p>
        </div>
        `).join('')}
      </div>
    </section>
`;

content = content.replace(/<!-- ============================================================\s*CARD 3 — FAQ SECTION\s*============================================================ -->[\s\S]*?<\/section>/, faqHtml);

fs.writeFileSync(filePath, content, 'utf8');
console.log("Updated exact SEO yarn substitution FAQ");
