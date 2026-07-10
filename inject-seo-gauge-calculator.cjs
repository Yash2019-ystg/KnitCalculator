/**
 * inject-seo-gauge-calculator.cjs
 * Injects SEO content section into gauge-calculator.astro before the FAQ card.
 */
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'src', 'pages', 'gauge-calculator.astro');

const SEO_BLOCK = `
    <!-- ============================================================
         SEO CONTENT SECTION — Knitting Gauge Calculator
         ============================================================ -->
    <section class="card" id="seo-content" style="margin-top: 24px;">
      <h2 style="font-size: 22px; font-weight: 700; color: var(--text-main); margin-bottom: 16px;">Why Every Knitter Needs a Knitting Gauge Calculator</h2>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        A <strong>knitting gauge calculator</strong> is the single most important tool for getting garments that actually fit. Gauge — the number of stitches and rows per unit of measurement — varies from knitter to knitter, even when using the exact same yarn and needles. If your tension is even slightly different from the pattern designer's, every measurement in the finished piece shifts: a sweater that should fit snugly ends up swimming on you, or a hat designed for an adult barely stretches over a child's head. A dedicated <strong>knitting gauge converter</strong> eliminates that guesswork by doing the ratio math for you, translating every stitch count in the pattern into the count that matches <em>your</em> gauge.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">How the Gauge Ratio Works</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        The core concept behind any <strong>stitch count converter</strong> is the gauge ratio. You divide your personal gauge by the pattern's stated gauge, and the result is a multiplier applied to every stitch count. For example, if a pattern lists 20 stitches per 10 cm but your swatch measures 22 stitches over the same distance, the ratio is 22 ÷ 20 = 1.1. A pattern instruction that calls for 100 stitches becomes 110 stitches at your gauge. This <strong>gauge ratio calculator</strong> approach works for both stitch gauge (horizontal) and row gauge (vertical), ensuring that width and length scale correctly together.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Batch Pattern Scaling vs. Manual Math</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        Manually recalculating every stitch count in a complex pattern is tedious and error-prone. A cardigan might have dozens of individual stitch counts — cast-on, body sections, armhole shaping, sleeve caps, neckband — and a single arithmetic slip can cascade through the entire project. A <strong>knit gauge tool</strong> that offers batch pattern scaling lets you paste or enter all of your pattern's stitch counts at once and receive corrected values in a single click. That is not just faster; it is dramatically more reliable, because the same ratio is applied consistently everywhere.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">When Gauge Matters Most</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        Not every project demands perfect gauge. A scarf or a dishcloth can tolerate a wide range of tensions without any real consequence. But for fitted garments — sweaters, socks, mittens, and structured accessories — gauge is non-negotiable. Even a half-stitch-per-inch difference on a sweater body that spans 200 stitches adds up to a full inch of ease lost or gained. When you are investing hours (or weeks) of knitting time, a <strong>pattern stitch converter</strong> ensures the finished dimensions match what you planned.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Repeat Rounding and Border Stitches</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        Raw ratio math often produces fractional stitch counts, and real patterns rarely work with fractions. GaugeScale's <strong>knitting gauge calculator</strong> handles this intelligently: it rounds results to the nearest whole number by default, but also lets you lock stitch-pattern repeats and border stitches. If your pattern uses a 6-stitch cable repeat with 2 border stitches on each side, the calculator adjusts the total so the repeat count stays intact and the borders remain untouched. This means your stitch patterns stay aligned and your edges look clean — no orphan stitches throwing off an otherwise perfect cable panel.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Start With an Accurate Swatch</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        No calculator can compensate for an inaccurate starting measurement. Before you enter your gauge, knit a proper swatch, wash and block it the way you will treat the finished item, and measure carefully. If you are unsure how to get the most reliable reading, check out our <a href="/how-to-measure-gauge" style="color: var(--accent); text-decoration: underline;">complete guide to measuring knitting gauge</a> for step-by-step instructions, common mistakes to avoid, and tips for tricky yarns. An accurate swatch plus GaugeScale's <strong>knitting gauge converter</strong> is the fastest path to a garment that fits right the first time.
      </p>
    </section>

`;

const content = fs.readFileSync(FILE, 'utf8');

const marker = `    <!-- ============================================================
         CARD 5 — FAQ SECTION
         ============================================================ -->`;

if (!content.includes(marker)) {
  console.error('ERROR: Could not find FAQ section marker in gauge-calculator.astro');
  process.exit(1);
}

if (content.includes('id="seo-content"')) {
  console.log('SEO content already injected into gauge-calculator.astro — skipping.');
  process.exit(0);
}

const updated = content.replace(marker, SEO_BLOCK + marker);

fs.writeFileSync(FILE, updated, 'utf8');
console.log('✅ SEO content injected into gauge-calculator.astro successfully.');
