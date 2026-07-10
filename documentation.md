# GaugeScale — Project Documentation

## What This Project Is
GaugeScale is a free knitting & crochet pattern scaler web tool featuring multiple specialized pages:

### 1. Knitting Gauge Calculator (`/gauge-calculator`)
- **Gauge Converter**: Calculates stitch and row multipliers by comparing pattern gauge vs. personal swatch gauge.
- **Batch Pattern Scaler**: Paste all pattern numbers, select a scale mode (stitches/rows), add optional repeats or border stitches, and get every number scaled instantly.
- **Quick Reference**: Includes a US ↔ UK ↔ metric needle size converter, a yarn weight reference table, and a quick inches ↔ cm length converter.
- **SEO Content**: ~600 words of unique SEO copywriting targeting "knitting gauge calculator" keywords.
- **FAQ Accordion**: 7 structured FAQs with FAQPage JSON-LD schema.

### 2. Crochet Gauge Calculator (`/crochet-gauge`)
- **Crochet Gauge Converter**: Calculates multipliers tailored for crochet pattern gauges.
- **Batch Pattern Scaler (Crochet)**: Scales crochet numbers in bulk, with optional border single crochet offset.
- **Quick Reference**: Features a Crochet Hook Size converter (US letter sizes to metric/UK) and a Crochet Stitch Abbreviations dictionary (US vs. UK terms with descriptions).
- **Stitch Height Reference**: Detailed table explaining typical row gauge heights for common crochet stitches and tips on hook adjustment.
- **SEO Content**: ~600 words of unique SEO copywriting targeting "crochet gauge calculator" keywords.
- **FAQ Accordion**: 7 structured FAQs with FAQPage JSON-LD schema.

### 3. Pattern Size Calculator (`/pattern-size-calculator`)
- **Gauge Input & Construction Warning**: Compares pattern gauge vs. swatch gauge (stitches + rows per 4 inches) and calculates stitch/row multipliers. Includes a **construction type warning system** — the page's key differentiator — that evaluates whether simple proportional scaling is safe for the selected garment type (straight, raglan, set-in, bias, modular, circular yoke, or other) and shows a green/yellow/red safety banner.
- **Batch Measurements Scaler**: Dynamic table pre-populated with 8 common garment measurements (chest, body length, sleeve length, etc.). Each row has a name, original value, type selector (stitch or row), and auto-calculated scaled value. Users can add/delete rows and copy all results to clipboard.
- **Quick Single Measurement**: Live-updating single measurement converter — enter a value, pick stitch or row type, see the scaled result instantly.
- **Gauge Difference Check**: Unique feature that flags when stitch and row multipliers diverge significantly. Shows percentage difference with color-coded thresholds (<3% green, 3–8% yellow, >8% red) and displays exact width/length scale percentages. Hidden until both multipliers are calculated.
- **What This Tool Cannot Do**: Honest limitations section covering raglan shaping math, set-in sleeve caps, stitch pattern repeats, and proportion guarantees when gauge ratios differ.
- **SEO Content**: ~600 words of unique SEO copywriting targeting "knitting pattern size calculator" keywords.
- **FAQ Accordion**: 6 structured FAQs with FAQPage JSON-LD schema.

### 4. Yarn Substitution Calculator (`/yarn-substitution`)
- **Yarn Compatibility Checker**: Enter original and substitute yarn details (weight, fiber, yardage) to receive an instant compatibility verdict and fiber behavior warnings.
- **Yardage Calculator**: Calculates total yards needed based on original pattern requirements, computes how many substitute skeins to buy, and includes a recommended 10% buffer.
- **Quick Yardage Estimator**: Standalone calculator for exact skein counts and custom buffer percentages.
- **Fiber Behavior Guide**: Reference table explaining elasticity, drape, care, and best uses for common yarn fibers.
- **SEO Content**: ~600 words of unique SEO copywriting targeting "yarn substitution calculator" keywords.
- **FAQ Accordion**: 6 structured FAQs with FAQPage JSON-LD schema.

### 5. How to Measure Gauge Guide (`/how-to-measure-gauge`)
- **What is Gauge?**: Introductory explanation with stat boxes and CTA buttons.
- **What You Need Before You Start**: Checklist of materials.
- **How to Make Your Gauge Swatch**: 5 numbered steps.
- **How to Measure Your Swatch**: 5 numbered steps.
- **Common Mistakes and How to Fix Them**: 6 mistake blocks.
- **What To Do When Your Gauge Doesn't Match**: 3 scenario cards.
- **How to Adjust a Raglan Knitting Pattern**: Extensive content with steps, mistake blocks, and raglan math table.
- **Quick Gauge Checker**: Interactive mini-tool.

### 6. Landing / Hub Page (`/` — `index.astro`)
- Links to all 5 tool pages with descriptions and CTAs.
- Serves as the main entry point and site navigation hub.

### 7. Info Pages
- **Privacy Policy** (`/privacy-policy`)
- **Terms & Conditions** (`/terms-and-conditions`)
- **About** (`/about`)
- **Contact** (`/contact`)

### 8. Error Pages
- **404** — Custom "page not found" design with navigation back to tools.
- **500** — Custom server error page.

## Architecture (Rebuilt 2025-07-01)
The app is built as a multi-page static site using Astro.

### Why pure static HTML/JS?
The previous version had the JS in a standard Astro `<script>` tag. Astro's build system extracted it into an external module file (`type="module"`), which caused a critical bug: Astro's HMR and module processing could detach cached DOM element references, so `document.getElementById()` returned stale elements whose `.value` was always `""`. 

### How the rebuild avoids that bug
- **`<script is:inline>`** — Tells Astro to embed the JS directly in the HTML output without touching it. No bundling, no modules, no external files.
- **`<style is:inline>`** — Same for CSS. No scoped styles, no processing.
- **`DOMContentLoaded`** — ALL JavaScript is wrapped in a single `DOMContentLoaded` listener. Nothing runs before the DOM is ready.
- **Fresh DOM reads** — `updateGauge()` reads inputs via `document.getElementById()` every time it's called. No cached element references.
- **Zero framework hydration** — No islands, no client directives, no component lifecycle.

### Data flow — Gauge Calculator / Crochet Gauge / Yarn Substitution
```
User types in gauge inputs
  → 'input' event fires
  → updateGauge() reads 4 fields by ID, calculates multipliers
  → Updates display (multiplier chips + explanation text)
  → saveGauge() persists to localStorage if checkbox is on

User clicks "Convert All Numbers"
  → Handler calls updateGauge() as FIRST LINE (defensive)
  → Reads stitchMultiplier or rowMultiplier variable directly
  → If null → inline error message (never alert())
  → Parses textarea, applies math, renders results table
  → Calls initTooltips() to bind tooltip events on new icons
```

### Data flow — Pattern Size Calculator
```
User types in any of 4 gauge inputs
  → 'input' event fires
  → updateGauge() reads all 4 fields by ID, calculates multipliers
  → Cascades: scaleAllMeasurements() + updateSingleCalc() + updateGaugeDiff()
  → If both multipliers set: checkConstruction() re-evaluates safety banner

User changes construction type dropdown
  → 'change' event fires
  → checkConstruction() evaluates value, shows green/yellow/red banner

User types in measurement table row
  → 'input' event fires on that row's number input
  → scaleRow() applies the correct multiplier (stitch or row) to that row

User types in single measurement input
  → 'input' event fires
  → updateSingleCalc() applies multiplier, updates result display

Gauge difference card
  → Hidden when either multiplier is null
  → Shown when both are set, with color threshold: <3% / 3–8% / >8%
```

### Key implementation details
- **Tooltip system**: One shared `<div id="tooltip">` is positioned via JS on hover/focus/click. All tooltip content lives in `data-tooltip` attributes. Never rendered as inline text.
- **localStorage keys**: `gaugescale_gauge` (knitting), `gaugescale_crochet_gauge` (crochet) — stores JSON: `{pSt, pRw, ySt, yRw}`
- **Unit toggle**: Changes labels only ("PER 4 INCHES" ↔ "PER 10 CM"). Math is gauge-unit-agnostic.
- **No `alert()` calls anywhere** — all validation uses an inline `.error-msg` div.
- **Dark mode**: All pages use CSS custom properties defined in `public/theme.css`. Theme toggle persists to `localStorage` key `theme`.

### SEO implementation
- Each tool page has unique ~600-word SEO copywriting (no keyword cannibalization).
- Each tool page has FAQPage JSON-LD structured data + visible accordion FAQ section.
- Each tool page has WebApplication JSON-LD structured data.
- Each page has a canonical URL, meta description, and proper heading hierarchy.

## Math specification
```
stitchMultiplier = patternStitches / yourStitches
rowMultiplier    = patternRows / yourRows

For each number to convert:
  1. If border stitches set: subtract (border × 2)
  2. Multiply by activeMultiplier
  3. If pattern repeat set: round UP to nearest multiple
     Math.ceil(result / repeat) × repeat
     If no repeat: Math.round(result)
  4. If border stitches set: add (border × 2) back
```

## Test cases (verified ✓)

### Batch Pattern Scaler (Gauge Calculator page)
```
Pattern: 20 stitches / 28 rows per 4 inches
Your:    22 stitches / 30 rows per 4 inches
→ stitchMultiplier = 0.909, rowMultiplier = 0.933

Repeat = 4, Border = 2, Mode = stitches
Input: 96, 42, 20, 18, 36

96 → 88 (83.6) ✓
42 → 40 (34.5) ✓
20 → 20 (14.5) ✓
18 → 20 (12.7) ✓
36 → 36 (29.1) ✓
```

### Pattern Size Calculator
```
Pattern: 20 stitches / 28 rows per 4 inches
Your:    22 stitches / 30 rows per 4 inches
→ stitchMultiplier = 20/22 = 0.909, rowMultiplier = 28/30 = 0.933

Measurements scaler:
  Chest circumference (stitch): 40 × 0.909 = 36.36 ✓
  Body length (row):            24 × 0.933 = 22.39 ✓

Single measurement:
  36 (stitch): 36 × 0.909 = 32.72 ✓

Gauge difference:
  diff = |0.909 − 0.933| / ((0.909 + 0.933) / 2) × 100
       = 0.024 / 0.921 × 100 = 2.6%
  → GREEN box (< 3%) ✓
  Width scale: 90.9%, Length scale: 93.3% ✓

Construction warnings:
  "Straight"      → GREEN  "Safe to Scale" ✓
  "Raglan"        → YELLOW "Scale With Caution" ✓
  "Circular yoke" → YELLOW "Scale With Caution" ✓
  "Set-in"        → RED    "Not Recommended" ✓
  "Bias"          → RED    "Not Recommended" ✓
  "Modular"       → RED    "Not Recommended" ✓
  "Other"         → YELLOW "Check Your Pattern First" ✓
  (none selected) → hidden ✓
```

## File structure
```text
src/pages/
  index.astro                       ← Landing / Hub Page
  gauge-calculator.astro            ← Knitting Gauge Calculator
  crochet-gauge.astro               ← Crochet Gauge Calculator
  pattern-size-calculator.astro     ← Pattern Size Calculator
  yarn-substitution.astro           ← Yarn Substitution Calculator
  how-to-measure-gauge.astro        ← Guide: How to Measure Gauge
  privacy-policy.astro              ← Privacy Policy
  terms-and-conditions.astro        ← Terms & Conditions
  about.astro                       ← About Us
  contact.astro                     ← Contact Us
  404.astro                         ← Custom 404 Error Page
  500.astro                         ← Custom 500 Error Page

public/
  theme.css                         ← Global CSS variables & dark mode
  favicon.ico                       ← Site favicon
  favicon.svg                       ← SVG favicon
  robots.txt                        ← Crawler directives
  sitemap.xml                       ← XML sitemap
```

## Running locally
```bash
npm run dev            # Starts Astro dev server at localhost:4321
npm run build          # Builds to dist/
npm run preview        # Serves the built output
```
