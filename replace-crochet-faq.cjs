const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'crochet-gauge.astro');
let content = fs.readFileSync(filePath, 'utf8');

const updatedFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is gauge in crochet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Gauge in crochet is the measurement of how many stitches and rows fit within a specific area — typically 4 inches square. It tells you how densely or loosely your crochet fabric is worked. Every crochet pattern is written for a specific gauge, and matching it ensures your finished project comes out the intended size. Gauge varies by hook size, yarn weight, fiber content, and your personal tension."
      }
    },
    {
      "@type": "Question",
      "name": "What is a gauge swatch in crochet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A gauge swatch is a small sample of crochet fabric worked in the same stitch, yarn, and hook size you plan to use for your project. You measure it to find your personal gauge — how many stitches and rows fit in 4 inches. A swatch should be at least 6 inches wide so you can measure in the center, away from the uneven edges."
      }
    },
    {
      "@type": "Question",
      "name": "What is a crochet gauge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A crochet gauge is simply your personal stitch density — how many stitches fit across 4 inches and how many rows fit down 4 inches of your crochet fabric. It depends on your hook size, yarn thickness, and how tightly or loosely you hold your yarn. Two crocheters using identical materials can produce different gauges because personal tension varies between individuals."
      }
    },
    {
      "@type": "Question",
      "name": "How do you gauge crochet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To gauge crochet, make a swatch at least 6 inches wide in your project's main stitch. Block and dry it flat. Lay a ruler across the CENTER of the swatch and count how many stitches fit across 4 inches. Then count rows down 4 inches. These two numbers are your gauge. Enter them into a crochet gauge calculator alongside the pattern's gauge to get your conversion multiplier."
      }
    },
    {
      "@type": "Question",
      "name": "How do you check gauge in crochet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Checking gauge requires a blocked swatch, a ruler, and patience. Always measure in the center of your swatch — edge stitches are tighter and will give a false reading. Count complete stitches and include half stitches (count 0.5 if you see half a stitch at the edge of your 4 inches). Use a crochet gauge tool like GaugeScale to convert your pattern if your numbers don't match."
      }
    },
    {
      "@type": "Question",
      "name": "How do you measure crochet gauge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Place your blocked, dry swatch on a flat surface without stretching it. Position a ruler horizontally across the middle of the swatch. Count every stitch that fits within 4 inches — including half stitches. Repeat vertically for row gauge. If your swatch is too small to measure reliably, make a larger one. Accurate measurement of both stitch and row gauge is essential before starting any sized garment."
      }
    },
    {
      "@type": "Question",
      "name": "Does hook size affect crochet gauge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes — hook size is the primary way crocheters adjust gauge. A larger hook produces fewer stitches per inch (looser fabric), while a smaller hook produces more stitches per inch (tighter fabric). If your gauge swatch shows too many stitches per 4 inches compared to the pattern, try going up one hook size. If too few, go down one size. Always re-swatch after changing hook size."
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
      <p class="card-subtitle">Common questions about crochet gauge</p>
      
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
console.log("Updated exact SEO crochet FAQ");
