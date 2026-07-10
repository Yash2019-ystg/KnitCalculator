/**
 * inject-seo-crochet-gauge.cjs
 * Injects SEO content section into crochet-gauge.astro before the FAQ card.
 */
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'src', 'pages', 'crochet-gauge.astro');

const SEO_BLOCK = `
    <!-- ============================================================
         SEO CONTENT SECTION — Crochet Gauge Calculator
         ============================================================ -->
    <section class="card" id="seo-content" style="margin-top: 24px;">
      <h2 style="font-size: 22px; font-weight: 700; color: var(--text-main); margin-bottom: 16px;">What Is a Crochet Gauge Calculator — and Why Does Crochet Gauge Need Its Own Tool?</h2>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        A <strong>crochet gauge calculator</strong> converts every stitch and row count in a pattern to match the gauge <em>you</em> actually get with your hook and yarn, rather than the gauge the pattern designer achieved. While the underlying ratio math is similar to what a knitting tool does, crochet has its own set of quirks that demand a purpose-built <strong>crochet gauge converter</strong>. Stitch heights vary far more across crochet stitches — a single crochet is roughly half the height of a double crochet — so row gauge and stitch gauge often need completely independent scaling factors. GaugeScale's <strong>crochet gauge tool</strong> handles both axes separately, giving you accurate results whether you are working a dense amigurumi sphere or an airy lace shawl.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Why Crochet Gauge Is Uniquely Challenging</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        Crocheters face a gauge challenge that knitters rarely encounter: the "golden loop." Every crocheter wraps yarn around their hook slightly differently, and even small variations in loop size compound across an entire row. Two crocheters using the same hook, the same yarn, and the same stitch can still end up with noticeably different fabric dimensions. On top of that, stitch height is far more variable in crochet than in knitting. A treble crochet sits much taller than a half-double crochet, so a pattern that mixes stitch types within a row can produce gauge readings that feel inconsistent. A <strong>crochet tension calculator</strong> accounts for this by letting you enter stitch and row gauge independently, ensuring that vertical and horizontal scaling stay accurate even when stitch types change.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">How the Crochet Gauge Converter Handles Stitch and Row Gauge</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        GaugeScale's <strong>crochet stitch calculator</strong> works in two passes. First, it calculates your horizontal ratio — your stitch gauge divided by the pattern's stitch gauge — and applies it to every stitch count. Then it calculates the vertical ratio using your row gauge and applies that to every row count. Because these ratios are often different in crochet, keeping them separate prevents the kind of distortion you would get from a single all-purpose multiplier. The result is a scaled pattern where widths and heights both match your actual fabric, not just one dimension at the expense of the other.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">The Role of Hook Size in Gauge</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        Hook size is the primary lever crocheters use to adjust gauge, but its effect is not always linear. Moving up half a millimetre in hook diameter can change your stitch count per 10 cm by one, two, or even three stitches depending on the yarn weight and fibre content. Cotton, for instance, has almost no elasticity, so hook changes have an outsized impact. A <strong>hook gauge converter</strong> does not tell you which hook to use — that is what your swatch is for — but once you have found the right hook and measured your resulting gauge, it translates the entire pattern to those exact numbers. This saves you from the trap of guessing at hook adjustments mid-project and hoping for the best.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Crochet-Specific Features</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        GaugeScale goes beyond basic ratio math with features tailored specifically for crochet. The built-in <strong>stitch abbreviation decoder</strong> helps you interpret shorthand like <em>hdc</em>, <em>dc2tog</em>, or <em>FPdc</em> — especially useful when you are working from patterns written in an unfamiliar style or regional terminology (US vs. UK). There is also a stitch-height reference chart so you can see at a glance how tall each stitch type is relative to a single crochet, making it easier to predict how stitch substitutions will affect your row count. These tools sit right alongside the <strong>crochet gauge tool</strong>, so you can decode, reference, and scale without switching between tabs.
      </p>

      <h3 style="font-size: 17px; font-weight: 600; color: var(--text-main); margin-bottom: 10px; margin-top: 24px;">Get the Most From Your Swatch</h3>
      <p style="font-size: 15px; color: var(--text-muted); line-height: 1.8; margin-bottom: 16px;">
        The accuracy of any <strong>crochet gauge calculator</strong> is only as good as the swatch you feed it. Crochet fabric can relax or tighten significantly after washing — especially with natural fibres — so always block your swatch the same way you plan to care for the finished item. If you are not sure about best practices, our <a href="/how-to-measure-gauge" style="color: var(--accent); text-decoration: underline;">guide to measuring gauge</a> walks you through swatch sizing, blocking methods, and measurement techniques step by step. A carefully measured swatch plus GaugeScale's <strong>crochet gauge converter</strong> is the fastest route to a project that turns out exactly the size you intended.
      </p>
    </section>

`;

const content = fs.readFileSync(FILE, 'utf8');

const marker = `    <!-- ============================================================
         CARD 5 — FAQ SECTION
         ============================================================ -->`;

if (!content.includes(marker)) {
  console.error('ERROR: Could not find FAQ section marker in crochet-gauge.astro');
  process.exit(1);
}

if (content.includes('id="seo-content"')) {
  console.log('SEO content already injected into crochet-gauge.astro — skipping.');
  process.exit(0);
}

const updated = content.replace(marker, SEO_BLOCK + marker);

fs.writeFileSync(FILE, updated, 'utf8');
console.log('✅ SEO content injected into crochet-gauge.astro successfully.');
