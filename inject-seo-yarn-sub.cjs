const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'yarn-substitution.astro');
let content = fs.readFileSync(filePath, 'utf8');

const seoBlock = `
    <!-- ============================================================
         SEO CONTENT SECTION
         ============================================================ -->
    <section class="card" id="seo-content" style="margin-top: 24px;">
      <h2 style="font-size: 22px; font-weight: 700; color: var(--text-main); margin-bottom: 16px;">What Is Yarn Substitution and When Do You Need It?</h2>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;"><strong>Yarn substitution</strong> is the process of replacing the yarn specified in a knitting pattern with a different yarn that produces a comparable result. Crafters need to substitute yarn more often than you might expect: the original yarn may be <strong>discontinued</strong>, unavailable in your region, outside your budget, or simply not available in the color you want. A reliable <strong>yarn substitution calculator</strong> takes the guesswork out of this process by comparing the critical specifications of the original and replacement yarns and telling you exactly how much of the new yarn to buy. Whether you call it a <strong>yarn replacement calculator</strong>, a <strong>substitute yarn finder</strong>, or a <strong>yarn swap tool</strong>, the goal is the same — ensuring your finished project looks and feels the way the designer intended, even though you are working with different materials.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">How a Yarn Substitution Calculator Works</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">A <strong>yarn substitution website</strong> typically asks you for three pieces of information about both the original and the substitute yarn: the <strong>weight category</strong> (lace, fingering, sport, DK, worsted, bulky, etc.), the <strong>yardage per skein</strong>, and the <strong>fiber content</strong>. It then calculates whether the two yarns are compatible and, crucially, how many skeins of the substitute you will need to complete the project. Some calculators also factor in the recommended needle size and the manufacturer's suggested gauge, giving you an even clearer picture of whether the swap is likely to succeed.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">The Three Pillars of Safe Yarn Substitution</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">Successful yarn substitution rests on three pillars: <strong>weight category, fiber behavior, and yardage math</strong>. First, matching the weight category ensures the substitute yarn knits up at roughly the same gauge on similar needles. A DK-weight yarn will not behave like a bulky yarn, no matter how you adjust your needle size. Second, fiber behavior determines how the finished fabric drapes, stretches, and holds its shape — a topic we explore in more detail below. Third, yardage math ensures you purchase enough yarn. Even when two yarns share the same weight category, their yardage per skein can differ significantly (one brand's worsted skein may offer 220 yards while another offers only 128), so a straight skein-for-skein swap can leave you short.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Why Fiber Content Matters More Than You Think</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">Two yarns can share the same weight label and still produce dramatically different fabrics because of their <strong>fiber content</strong>. Wool and wool-blend yarns are naturally <strong>elastic</strong> — they bounce back after stretching, which makes them ideal for ribbing, fitted garments, and structured stitch patterns. Cotton, linen, and silk, by contrast, are <strong>inelastic</strong>; they produce a fabric that drapes beautifully but tends to grow with wear and does not spring back into shape. Blocking behavior also varies by fiber: wool can be aggressively wet-blocked to even out stitches, while acrylic requires steam blocking and cannot be reshaped once heat-set. When using a <strong>yarn replacement calculator</strong>, always compare the fiber categories of the original and substitute, and consider how the differences will affect the finished piece.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Calculating How Many Skeins You Need</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">The simplest yardage calculation works like this: multiply the number of skeins the pattern requires by the yardage per skein of the <em>original</em> yarn to get the total yardage needed. Then divide that total by the yardage per skein of the <em>substitute</em> yarn and round up to the next whole skein. For example, if a pattern calls for 6 skeins at 220 yards each (1,320 yards total) and your substitute comes in 150-yard skeins, you need 1,320 ÷ 150 = 8.8, rounded up to <strong>9 skeins</strong>. Always round up — running out of yarn mid-project, especially with a dye lot you cannot reorder, is one of the most frustrating experiences in knitting. This <strong>yarn swap tool</strong> performs that calculation for you automatically.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Swatching: The Non-Negotiable Final Step</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">Even after a <strong>yarn substitution calculator</strong> confirms that two yarns are a strong match on paper, you should always knit a gauge swatch with the substitute yarn before starting the project. Calculators compare published specifications, but your personal knitting tension, your chosen needle material (wood vs. metal), and even the stitch pattern itself can cause the actual gauge to deviate from the label. A swatch also lets you evaluate the fabric's hand, drape, and stitch definition — qualities that no calculator can measure. Treat the swatch as a dress rehearsal: it takes an hour but can save you weeks of rework.</p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Verifying Gauge After Substitution</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">Once you have swatched with the substitute yarn, run the results through our <a href="/gauge-calculator" style="color: var(--accent); text-decoration: underline;">gauge calculator</a> to see exactly how your stitches and rows per unit compare to the pattern's requirements. If the numbers are slightly off, you may need to go up or down a needle size and re-swatch. This extra verification step closes the loop: the <strong>substitute yarn finder</strong> gets you to the right ballpark, the swatch confirms the fabric, and the gauge calculator ensures the measurements will be accurate.</p>
    </section>

`;

const marker = `    <!-- ============================================================
         CARD 3 — FAQ SECTION
         ============================================================ -->`;

if (!content.includes(marker)) {
  console.error('ERROR: Could not find FAQ section marker in yarn-substitution.astro');
  process.exit(1);
}

// Check if already injected
if (content.includes('id="seo-content"')) {
  console.log('SEO content already injected into yarn-substitution.astro, skipping.');
  process.exit(0);
}

content = content.replace(marker, seoBlock + marker);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully injected SEO content into yarn-substitution.astro');
