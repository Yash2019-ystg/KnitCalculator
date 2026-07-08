const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'gauge-calculator.astro');
let content = fs.readFileSync(filePath, 'utf8');

const updatedFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is a knitting gauge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Gauge in knitting refers to the number of stitches and rows that fit within a specific measurement — usually 4 inches or 10cm. Every pattern is written assuming a particular gauge. If your gauge differs from the pattern's, your finished project will come out a different size than intended, even if you follow every instruction correctly."
      }
    },
    {
      "@type": "Question",
      "name": "How does a knitting gauge calculator work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A knitting gauge calculator compares your actual gauge (measured from a swatch) against the pattern's gauge. It calculates a multiplier — the ratio between the two gauges — and applies that multiplier to every stitch count in the pattern. GaugeScale's gauge calculator lets you paste all your pattern numbers at once and converts them instantly."
      }
    },
    {
      "@type": "Question",
      "name": "What is a knitting gauge converter used for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A knit gauge converter is used when your personal knitting tension doesn't match what a pattern assumes. Instead of manually recalculating every stitch count one by one, a gauge converter calculates the ratio between gauges and applies it to all your numbers automatically — saving significant time on complex patterns."
      }
    },
    {
      "@type": "Question",
      "name": "How do I measure my knitting gauge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Knit a swatch at least 6 inches wide using your actual yarn and needles. Block it and let it dry completely. Lay it flat and count stitches across 4 inches in the center — never at the edges. Count rows down 4 inches the same way. Record both numbers. These are the values to enter as Your Gauge in the calculator."
      }
    },
    {
      "@type": "Question",
      "name": "Why doesn't my gauge match the pattern?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Gauge is affected by your personal knitting tension, needle material (metal vs wood), yarn fiber content, and stitch pattern. Most knitters don't naturally match a pattern's gauge exactly. That's normal — the gauge calculator exists precisely to handle this, so you can adjust the pattern to fit your actual tension instead of fighting to change how you knit."
      }
    },
    {
      "@type": "Question",
      "name": "Does gauge matter for all knitting projects?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Gauge matters most for fitted garments like sweaters, socks, and gloves where size is critical. For accessories like scarves, dishcloths, and most blankets, being slightly off gauge usually doesn't matter — the finished size will vary slightly but the item will still be functional and attractive."
      }
    },
    {
      "@type": "Question",
      "name": "What is a stitch multiplier?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A stitch multiplier is the ratio between your gauge and the pattern's gauge. For example, if the pattern asks for 20 stitches per 4 inches but you knit 22 stitches per 4 inches, your stitch multiplier is 20 divided by 22 = 0.909. Multiply every stitch count in the pattern by 0.909 to get the adjusted counts that will produce the correct finished size with your tension."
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
         CARD 5 — FAQ SECTION
         ============================================================ -->
    <section class="card" id="faq-card" style="margin-top: 40px; margin-bottom: 40px;">
      <div class="card-header">
        <h2 class="card-title">
          <div class="card-icon">?</div>
          Frequently Asked Questions
        </h2>
      </div>
      <p class="card-subtitle">Common questions about knitting gauge</p>
      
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

content = content.replace(/<!-- ============================================================\s*CARD 5 — FAQ SECTION\s*============================================================ -->[\s\S]*?<\/section>/, faqHtml);

fs.writeFileSync(filePath, content, 'utf8');
console.log("Updated knitting FAQ");
