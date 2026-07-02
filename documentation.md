# StitchScale — Project Documentation

## What This Project Is
StitchScale is a free knitting & crochet pattern scaler web tool featuring multiple specialized pages:

### 1. Knitting Gauge Calculator (Home / `index.astro`)
- **Gauge Converter**: Calculates stitch and row multipliers by comparing pattern gauge vs. personal swatch gauge.
- **Batch Pattern Scaler**: Paste all pattern numbers, select a scale mode (stitches/rows), add optional repeats or border stitches, and get every number scaled instantly.
- **Quick Reference**: Includes a US ↔ UK ↔ metric needle size converter, a yarn weight reference table, and a quick inches ↔ cm length converter.

### 2. Yarn Substitution Calculator (`/yarn-substitution`)
- **Yarn Compatibility Checker**: Enter original and substitute yarn details (weight, fiber, yardage) to receive an instant compatibility verdict and fiber behavior warnings.
- **Yardage Calculator**: Calculates total yards needed based on original pattern requirements, computes how many substitute skeins to buy, and includes a recommended 10% buffer.
- **Quick Yardage Estimator**: Standalone calculator for exact skein counts and custom buffer percentages.
- **Fiber Behavior Guide**: Reference table explaining elasticity, drape, care, and best uses for common yarn fibers.

### 3. Crochet Gauge Calculator (`/crochet-gauge`)
- **Crochet Gauge Converter**: Calculates multipliers tailored for crochet pattern gauges.
- **Batch Pattern Scaler (Crochet)**: Scales crochet numbers in bulk, with optional border single crochet offset.
- **Quick Reference**: Features a Crochet Hook Size converter (US letter sizes to metric/UK) and a Crochet Stitch Abbreviations dictionary (US vs. UK terms with descriptions).
- **Stitch Height Reference**: Detailed table explaining typical row gauge heights for common crochet stitches and tips on hook adjustment.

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

### Data flow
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

### Key implementation details
- **Tooltip system**: One shared `<div id="tooltip">` is positioned via JS on hover/focus/click. All tooltip content lives in `data-tooltip` attributes. Never rendered as inline text.
- **localStorage key**: `stitchscale_gauge` (stores JSON: `{pSt, pRw, ySt, yRw}`)
- **Unit toggle**: Changes labels only ("PER 4 INCHES" ↔ "PER 10 CM"). Math is gauge-unit-agnostic.
- **No `alert()` calls anywhere** — all validation uses an inline `.error-msg` div.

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

## Test case (verified ✓)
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

## File structure
```text
src/pages/index.astro             ← Home (Knitting Gauge)
src/pages/yarn-substitution.astro ← Yarn Substitution Calculator
src/pages/crochet-gauge.astro     ← Crochet Gauge Calculator
verify-math.cjs                   ← Node.js script to verify conversion math
public/favicon.ico                ← Site favicon
public/favicon.svg                ← SVG favicon
```

## Running locally
```bash
npm run dev            # Starts Astro dev server at localhost:4321
npm run build          # Builds to dist/
npm run preview        # Serves the built output
```
