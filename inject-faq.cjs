const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'gauge-calculator.astro');
let content = fs.readFileSync(filePath, 'utf8');

const faqSchema = {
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
        "text": "Gauge is highly personal. Even if you use the exact same yarn and needle size recommended in a pattern, your tension, needle material, and knitting style will make your gauge unique. That's why it's so common for gauges to mismatch, making a gauge converter an essential tool for adjusting patterns to fit you."
      }
    }
  ]
};

// 1. Inject the FAQ schema into the head
const faqScript = `\n  <script type="application/ld+json">\n${JSON.stringify(faqSchema, null, 2)}\n  </script>`;
content = content.replace(/<\/head>/, `${faqScript}\n</head>`);

// 2. Inject the visible FAQ section at the bottom of <main>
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
console.log("FAQ injected into gauge-calculator.astro");
