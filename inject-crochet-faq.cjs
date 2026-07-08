const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'crochet-gauge.astro');
let content = fs.readFileSync(filePath, 'utf8');

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is gauge in crochet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Gauge in crochet is the measurement of how many stitches and rows fit within a specific area — typically 4 inches or 10cm. It determines the final size of your project and ensures your garment will fit correctly."
      }
    },
    {
      "@type": "Question",
      "name": "How do I measure my crochet gauge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Make a swatch at least 6 inches square, block it according to the yarn label, and lay it flat. Place a rigid ruler across the center (never the edges) and count the number of stitches horizontally across 4 inches, and the number of rows vertically down 4 inches."
      }
    },
    {
      "@type": "Question",
      "name": "Why doesn't my crochet gauge match the pattern?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your personal tension, hook material (like aluminum vs. bamboo), and how you hold the yarn all uniquely change the size of your stitches. The 'golden loop' (how much you lift the yarn before pulling through) heavily affects crochet row height. It is very common to not match gauge exactly."
      }
    },
    {
      "@type": "Question",
      "name": "Does gauge matter for amigurumi and blankets?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For blankets, gauge only matters if you have a limited amount of yarn or want a very specific finished size. For amigurumi, exact dimensions aren't critical, but you must crochet tightly enough (a tight gauge) so the stuffing doesn't show through the fabric."
      }
    },
    {
      "@type": "Question",
      "name": "How does a crochet gauge calculator work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A crochet gauge calculator divides the pattern's gauge by your actual swatch's gauge to generate a multiplier. You then multiply the pattern's stitch and row counts by this number to instantly convert the entire pattern to match your personal tension."
      }
    },
    {
      "@type": "Question",
      "name": "What is a stitch multiplier in crochet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It is the mathematical ratio between what the pattern asked for and what you actually crocheted. Using a stitch multiplier is the easiest way to mathematically resize a pattern without having to change the way you naturally hold your yarn or hook."
      }
    },
    {
      "@type": "Question",
      "name": "How do I adjust hook size to meet gauge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you have too many stitches per inch compared to the pattern, your stitches are too small — try going up a hook size. If you have too few stitches per inch, your stitches are too big — try going down a hook size."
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
      <p class="card-subtitle">Common questions about crochet gauge</p>
      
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
console.log("FAQ injected into crochet-gauge.astro");
