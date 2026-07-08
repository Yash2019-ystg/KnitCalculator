const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'pattern-size-calculator.astro');
let content = fs.readFileSync(filePath, 'utf8');

const faqSchema = {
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
        "text": "Enter the pattern's gauge and your actual gauge into a knitting pattern size calculator. The tool calculates stitch and row multipliers automatically. Apply the stitch multiplier to width measurements (chest, sleeve width, neck) and the row multiplier to length measurements (body length, sleeve length, armhole depth). Always check that your construction type supports simple proportional scaling before starting."
      }
    },
    {
      "@type": "Question",
      "name": "How do you make a knitting pattern a smaller size?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Making a knitting pattern smaller works the same way as making it larger — calculate your gauge ratio and apply it to all measurements. If your gauge is tighter than the pattern (more stitches per inch), following the instructions exactly will naturally result in a smaller garment. You can use our calculator to see exactly what dimensions you will get before casting on."
      }
    },
    {
      "@type": "Question",
      "name": "Can I resize a knitting pattern by just changing needle sizes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, but with caution! Changing needle sizes alters the drape and fabric density. If you go up a needle size to make a pattern larger, the fabric might become too loose or see-through. If you go down a size, it might become too stiff. It is usually safer to use a pattern size calculator to adjust the stitch counts while maintaining a fabric density you actually like."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need to recalculate armholes when resizing a sweater pattern?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Armhole depth and width are critical to fit. A simple mathematical multiplier works well for drop-shoulder and basic raglan constructions. However, set-in sleeves require complex adjustments because the sleeve cap curve must precisely match the armscye curve. Our calculator will alert you if your specific construction type is difficult to safely scale."
      }
    },
    {
      "@type": "Question",
      "name": "How do you resize a pattern for a different yarn weight?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Resizing for a different yarn weight requires knitting a large gauge swatch in your new yarn to find your stitch and row counts. Once you have those, you can enter them into the size calculator along with the original pattern gauge. The calculator will provide the exact multipliers needed to adapt the original pattern instructions to your new, different weight yarn."
      }
    }
  ]
};

// 1. Inject the FAQ schema into the head
// Look for an existing </head> and replace it. Or see if JSON-LD exists.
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
      <p class="card-subtitle">Common questions about resizing knitting patterns</p>
      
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
console.log("FAQ injected into pattern-size-calculator.astro");
