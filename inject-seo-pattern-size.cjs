const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'pattern-size-calculator.astro');
let content = fs.readFileSync(filePath, 'utf8');

const seoBlock = `
    <!-- ============================================================
         SEO CONTENT SECTION
         ============================================================ -->
    <section class="card" id="seo-content" style="margin-top: 24px;">
      <h2 style="font-size: 22px; font-weight: 700; color: var(--text-main); margin-bottom: 16px;">How a Knitting Pattern Size Calculator Works</h2>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">A <strong>knitting pattern size calculator</strong> is a specialized tool that lets you resize a knitting pattern to match a different finished measurement, stitch gauge, or row gauge. Instead of reworking the math for every instruction line by line, you enter your target gauge and desired dimensions, and the calculator outputs the adjusted stitch and row counts you need. Whether you are trying to figure out <strong>how to resize a knitting pattern</strong> for a slightly larger chest circumference or adapting a vintage design that was written for a gauge you cannot replicate, a <strong>pattern resizing tool</strong> eliminates guesswork and dramatically reduces the chance of a misfit.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Proportional Scaling and Gauge Ratios</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">At the heart of every pattern resizing operation is a simple ratio: your gauge divided by the pattern's gauge. This produces a multiplier that you apply to stitch counts and row counts throughout the pattern. For example, if a pattern calls for 20 stitches per 10 cm but your swatch measures 22 stitches per 10 cm, your stitch multiplier is 20 ÷ 22 ≈ 0.909. You multiply every horizontal stitch count by that number, then round to the nearest whole stitch (respecting any stitch-repeat requirements). The process to <strong>scale a knitting pattern</strong> follows this principle consistently: find the ratio, apply it, and round sensibly.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Scaling Stitches (Width) vs. Rows (Length)</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">An important nuance in <strong>knitting pattern scaling</strong> is that width and length use separate multipliers. Stitch gauge controls the horizontal dimension — the number of stitches across a row — while row gauge controls the vertical dimension — how many rows make up a given length. Most knitters find their row gauge drifts further from the pattern's specification than their stitch gauge does, so blindly applying a single multiplier to everything produces garments that are the right width but the wrong length, or vice versa. A good <strong>pattern resizing tool</strong> keeps these two axes independent, letting you enter both your stitch gauge and your row gauge for precise results.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Construction Types: What Scales Well and What Doesn't</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">Not every sweater construction responds equally well to proportional scaling. <strong>Drop-shoulder</strong> and <strong>oversized boxy</strong> silhouettes are the most forgiving because they have minimal shaping — the body is essentially a rectangle, and the sleeves are sewn straight into the fabric without a shaped armhole. You can <strong>resize a sweater pattern</strong> with a drop-shoulder design simply by adjusting the total stitch and row counts, and the result will look proportionally correct. <strong>Set-in sleeve</strong> constructions, on the other hand, require a carefully curved armhole and a matching sleeve cap. Scaling these linearly can produce a sleeve cap that is too tall, too shallow, or doesn't ease into the armhole properly. Raglan and saddle-shoulder constructions fall somewhere in between — they scale reasonably well in small increments but may need manual tweaks for large size jumps.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Why Armhole Depth and Neck Shaping Need Special Attention</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">Two areas that deserve extra scrutiny when you <strong>scale a knitting pattern</strong> are armhole depth and neck shaping. Armhole depth does not scale in strict proportion to chest width — a person with a 50-inch chest does not need armholes that are 25 % deeper than those for a 40-inch chest. Similarly, neck width and the rate of decrease rows that form the neckline curve need careful consideration. After running the numbers through a calculator, it is wise to compare your adjusted armhole and neck measurements against a well-fitting garment or a reliable sizing chart to confirm they make anatomical sense.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Common Resizing Scenarios</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">The most frequent use case is <strong>going up or down one size</strong> — for example, a pattern is graded for sizes Small through XL, but you need a 2XL. In that scenario, you can use the gauge ratio to extend the stitch counts proportionally beyond the largest listed size. Another common scenario is adapting for different body measurements: perhaps the pattern's chest circumference is right for you, but the body length is too short, or the sleeve length needs to be extended. Because the calculator treats width and length independently, you can adjust only the rows without touching the stitch count, preserving the original horizontal proportions.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Getting Your Multiplier Right</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">The accuracy of any resized pattern depends entirely on the accuracy of the gauge multiplier you start with. Before using this pattern size calculator, we recommend running your swatch measurements through our <a href="/gauge-calculator" style="color: var(--accent); text-decoration: underline;">gauge calculator</a> to confirm your exact stitches and rows per unit of measurement. A precise gauge reading ensures the multiplier the calculator produces reflects your actual knitting tension, giving you the best possible chance of a perfect fit on the first attempt.</p>
    </section>

`;

const marker = `    <!-- ============================================================
         CARD 3 — FAQ SECTION
         ============================================================ -->`;

if (!content.includes(marker)) {
  console.error('ERROR: Could not find FAQ section marker in pattern-size-calculator.astro');
  process.exit(1);
}

// Check if already injected
if (content.includes('id="seo-content"')) {
  console.log('SEO content already injected into pattern-size-calculator.astro, skipping.');
  process.exit(0);
}

content = content.replace(marker, seoBlock + marker);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully injected SEO content into pattern-size-calculator.astro');
