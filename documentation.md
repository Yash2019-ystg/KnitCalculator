# StitchScale — Project Documentation

## What This Project Is
StitchScale is a free knitting & crochet pattern scaler web tool. It lets users:

1. **Gauge Converter** — Enter pattern gauge vs. their swatch gauge to get stitch/row multipliers.
2. **Batch Pattern Scaler** — Paste all pattern numbers, click Convert, and get every number scaled to their gauge. Supports pattern repeat rounding and border stitch offsets.
3. **Quick Reference** — Needle/hook size converter (US ↔ UK ↔ metric), yarn weight reference, and inches ↔ cm converter.

## Architecture (Rebuilt 2025-07-01)
The entire app lives in **one file**: `src/pages/index.astro`.

### Why a single file?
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
```
src/pages/index.astro   ← The only important file (full page)
verify-math.cjs         ← Node.js script to verify conversion math
public/favicon.ico      ← Site favicon
public/favicon.svg      ← SVG favicon
```

## Running locally
```bash
npm run dev            # Starts Astro dev server at localhost:4321
npm run build          # Builds to dist/
npm run preview        # Serves the built output
```
