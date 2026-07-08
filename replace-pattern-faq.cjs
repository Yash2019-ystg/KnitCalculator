const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'pattern-size-calculator.astro');
let content = fs.readFileSync(filePath, 'utf8');

const updatedFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you increase the size of a knitting pattern?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To increase the size of a knitting pattern, calculate the ratio of your desired finished measurements to the pattern's measurements. Multiply all stitch counts by your stitch gauge ratio and all row counts by your row gauge ratio. Alternatively, if your gauge is looser than the pattern calls for, simply working the next size up will often produce the larger finished measurements you need."
      }
    },
    {
      "@type": "Question",
      "name": "How do you adjust a knitting pattern to a larger size?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Enter the pattern's gauge and your actual gauge into a knitting pattern size calculator. The tool calculates stitch and row multipliers automatically. Apply the stitch multiplier to width measurements and the row multiplier to length measurements. Always check that your construction type supports simple proportional scaling before starting."
      }
    },
    {
      "@type": "Question",
      "name": "How do you make a knitting pattern a smaller size?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Making a knitting pattern smaller works the same way as making it larger — calculate your gauge ratio and apply it to all measurements. If your gauge is tighter than the pattern, your multiplier will be below 1.0 and all measurements will reduce proportionally. Alternatively, try the next size down in the pattern and see if the measurements match your target."
      }
    },
    {
      "@type": "Question",
      "name": "How do you double the size of a knitting pattern?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Doubling a pattern's size isn't as simple as multiplying everything by 2 — that would double both width AND length, making garments extremely long. Typically you want to increase width (chest, sleeve) without doubling the length. Scale width measurements by your desired ratio and adjust length measurements only if needed. Always recalculate shaping (armholes, neck, raglan) separately — these don't scale linearly."
      }
    },
    {
      "@type": "Question",
      "name": "How do you change needle size in a knitting pattern?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Changing needle size changes your gauge, which changes the finished size of your project. If you go up a needle size, your stitches get larger — you'll get fewer stitches per inch and your project will come out bigger than the pattern states. To compensate, calculate your new gauge with the new needles by swatching, then use a gauge calculator to adjust all stitch counts in the pattern to match your new gauge."
      }
    },
    {
      "@type": "Question",
      "name": "How do you make a knitting pattern a bigger size without changing the pattern?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The easiest way is to use a slightly larger needle size — this loosens your gauge and increases the finished dimensions. Alternatively, use a heavier yarn weight than the pattern specifies, which naturally produces larger stitches. Both methods change your gauge, so swatch first, measure your new gauge, and use a knitting pattern size calculator to check the finished measurements before committing to the full project."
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
      <p class="card-subtitle">Common questions about resizing knitting patterns</p>
      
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
console.log("Updated exact SEO pattern resizing FAQ");
