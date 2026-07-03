# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pattern-size-calculator.spec.js >> Pattern Size Calculator UI Tests >> Single measurement calculator
- Location: pattern-size-calculator.spec.js:104:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#single-result')
Expected: "32.72"
Received: "32.73"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('#single-result')
    14 × locator resolved to <div id="single-result" class="single-result-value">32.73</div>
       - unexpected value "32.73"

```

```yaml
- text: "32.73"
```

# Test source

```ts
  12  |     await expect(warning).toHaveClass(/cw-green/);
  13  |     await expect(warning).toContainText('Safe to Scale');
  14  |   });
  15  | 
  16  |   test('Construction warning — raglan', async ({ page }) => {
  17  |     await page.locator('#construction-type').selectOption('raglan');
  18  |     const warning = page.locator('#construction-warning');
  19  |     await expect(warning).toContainText('Scale With Caution');
  20  |     await expect(warning).toHaveClass(/cw-yellow/);
  21  |   });
  22  | 
  23  |   test('Construction warning — set-in sleeves', async ({ page }) => {
  24  |     await page.locator('#construction-type').selectOption('set-in');
  25  |     const warning = page.locator('#construction-warning');
  26  |     await expect(warning).toContainText('Not Recommended');
  27  |     await expect(warning).toHaveClass(/cw-red/);
  28  |   });
  29  | 
  30  |   test('Construction warning — hidden by default', async ({ page }) => {
  31  |     const warning = page.locator('#construction-warning');
  32  |     await expect(warning).not.toHaveClass(/visible/);
  33  |   });
  34  | 
  35  |   test('Gauge inputs update multipliers', async ({ page }) => {
  36  |     await page.locator('#pattern-stitches').fill('20');
  37  |     await page.locator('#pattern-rows').fill('28');
  38  |     await page.locator('#your-stitches').fill('22');
  39  |     await page.locator('#your-rows').fill('30');
  40  |     
  41  |     await expect(page.locator('#stitch-multiplier')).toHaveText('0.909');
  42  |     await expect(page.locator('#row-multiplier')).toHaveText('0.933');
  43  |   });
  44  | 
  45  |   test('Measurement table auto-calculates', async ({ page }) => {
  46  |     await page.locator('#pattern-stitches').fill('20');
  47  |     await page.locator('#pattern-rows').fill('28');
  48  |     await page.locator('#your-stitches').fill('22');
  49  |     await page.locator('#your-rows').fill('30');
  50  | 
  51  |     // First row original input
  52  |     const firstRowInput = page.locator('.measurements-table tbody tr').first().locator('.num-input');
  53  |     const firstRowResult = page.locator('.measurements-table tbody tr').first().locator('.scaled-value');
  54  |     const firstRowSelect = page.locator('.measurements-table tbody tr').first().locator('.type-select');
  55  | 
  56  |     await firstRowInput.fill('40');
  57  |     await expect(firstRowResult).toHaveText('36.36');
  58  | 
  59  |     await firstRowSelect.selectOption('row');
  60  |     await expect(firstRowResult).toHaveText('37.32');
  61  |   });
  62  | 
  63  |   test('Add row button', async ({ page }) => {
  64  |     const rows = page.locator('.measurements-table tbody tr');
  65  |     const initialCount = await rows.count();
  66  |     
  67  |     await page.locator('#add-row-btn').click();
  68  |     await expect(rows).toHaveCount(initialCount + 1);
  69  |     
  70  |     const newRowInput = rows.last().locator('.num-input');
  71  |     await expect(newRowInput).toHaveValue('');
  72  |   });
  73  | 
  74  |   test('Delete row button', async ({ page }) => {
  75  |     const rows = page.locator('.measurements-table tbody tr');
  76  |     const initialCount = await rows.count();
  77  |     
  78  |     await rows.first().locator('.delete-btn').click();
  79  |     await expect(rows).toHaveCount(initialCount - 1);
  80  |   });
  81  | 
  82  |   test('Gauge difference card hidden initially', async ({ page }) => {
  83  |     const card = page.locator('#gauge-diff-card');
  84  |     await expect(card).not.toHaveClass(/visible/);
  85  |   });
  86  | 
  87  |   test('Gauge difference card shows after gauge entry', async ({ page }) => {
  88  |     await page.locator('#pattern-stitches').fill('20');
  89  |     await page.locator('#pattern-rows').fill('28');
  90  |     await page.locator('#your-stitches').fill('22');
  91  |     await page.locator('#your-rows').fill('30');
  92  | 
  93  |     const card = page.locator('#gauge-diff-card');
  94  |     await expect(card).toHaveClass(/visible/);
  95  |     
  96  |     const box = page.locator('#diff-box');
  97  |     await expect(box).toHaveClass(/diff-green/);
  98  |     await expect(box).toContainText('2.6%');
  99  |     
  100 |     await expect(page.locator('#width-scale-pct')).toHaveText('90.9%');
  101 |     await expect(page.locator('#length-scale-pct')).toHaveText('93.3%');
  102 |   });
  103 | 
  104 |   test('Single measurement calculator', async ({ page }) => {
  105 |     await page.locator('#pattern-stitches').fill('20');
  106 |     await page.locator('#pattern-rows').fill('28');
  107 |     await page.locator('#your-stitches').fill('22');
  108 |     await page.locator('#your-rows').fill('30');
  109 | 
  110 |     await page.locator('#single-original').fill('36');
  111 |     await page.locator('#single-type').selectOption('stitch');
> 112 |     await expect(page.locator('#single-result')).toHaveText('32.72');
      |                                                  ^ Error: expect(locator).toHaveText(expected) failed
  113 | 
  114 |     await page.locator('#single-type').selectOption('row');
  115 |     await expect(page.locator('#single-result')).toHaveText('33.59');
  116 |   });
  117 | 
  118 |   test('No alert on missing gauge', async ({ page }) => {
  119 |     let alertFired = false;
  120 |     page.on('dialog', () => { alertFired = true; });
  121 | 
  122 |     // The single calc should show em dash instead of alerting
  123 |     await page.locator('#single-original').fill('36');
  124 |     await expect(page.locator('#single-result')).toHaveText('—');
  125 |     
  126 |     expect(alertFired).toBe(false);
  127 |   });
  128 | 
  129 |   test('Copy results button', async ({ page }) => {
  130 |     await page.locator('#pattern-stitches').fill('20');
  131 |     await page.locator('#pattern-rows').fill('28');
  132 |     await page.locator('#your-stitches').fill('22');
  133 |     await page.locator('#your-rows').fill('30');
  134 |     await page.locator('.measurements-table tbody tr').first().locator('.num-input').fill('40');
  135 | 
  136 |     const copyBtn = page.locator('#copy-results-btn');
  137 |     await copyBtn.click();
  138 |     await expect(copyBtn).toContainText('Copied! ✓');
  139 |   });
  140 | });
  141 | 
```