import { test, expect } from '@playwright/test';

test.describe('Crochet Gauge UI Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4321/crochet-gauge');
  });

  test('Navigation links present', async ({ page }) => {
    const gaugeCalcLink = page.locator('.nav-links a', { hasText: '← Gauge Calculator' });
    await expect(gaugeCalcLink).toHaveAttribute('href', '/');
    
    const yarnSubLink = page.locator('.nav-links a', { hasText: 'Yarn Substitution' });
    await expect(yarnSubLink).toBeVisible();
    
    const activeSpan = page.locator('.nav-links span.active');
    await expect(activeSpan).toHaveText('Crochet Gauge');
  });

  test('Gauge converter updates on input', async ({ page }) => {
    await page.fill('#pattern-stitches', '14');
    await page.fill('#pattern-rows', '16');
    await page.fill('#your-stitches', '16');
    await page.fill('#your-rows', '18');

    await expect(page.locator('#stitch-multiplier')).toHaveText('0.875');
    await expect(page.locator('#row-multiplier')).toHaveText('0.889');
    await expect(page.locator('#explanation')).toContainText('LARGER hook');
  });

  test('Hook size converter', async ({ page }) => {
    await page.selectOption('#hook-select', 'H/8');
    await expect(page.locator('#hook-result')).toContainText('5.0mm');
    await expect(page.locator('#hook-result')).toContainText('UK 6');
  });

  test('Stitch abbreviation reference', async ({ page }) => {
    await page.selectOption('#stitch-select', 'dc');
    await expect(page.locator('#stitch-result')).toContainText('Double Crochet');
    await expect(page.locator('#stitch-result')).toContainText('Treble Crochet');
  });

  test('Stitch height table exists', async ({ page }) => {
    const cardTitle = page.locator('#height-card .card-title');
    await expect(cardTitle).toContainText('Stitch Height Reference');
    
    const table = page.locator('.height-table');
    await expect(table.locator('td', { hasText: 'sc' }).first()).toBeVisible();
    await expect(table.locator('td', { hasText: 'dc' }).first()).toBeVisible();
    
    await expect(page.locator('text=US vs UK reminder')).toBeVisible();
  });

  test('Batch converter fires without alert', async ({ page }) => {
    let dialogFired = false;
    page.on('dialog', () => {
      dialogFired = true;
    });

    await page.fill('#pattern-stitches', '14');
    await page.fill('#pattern-rows', '16');
    await page.fill('#your-stitches', '16');
    await page.fill('#your-rows', '18');

    await page.fill('#pattern-numbers', '42\n18\n12');
    await page.click('#convert-btn');

    expect(dialogFired).toBeFalsy();
    await expect(page.locator('#results-section')).toHaveClass(/visible/);
    await expect(page.locator('#results-body tr').first().locator('.converted-main')).toBeVisible();
  });

  test('Inline error shows when no gauge entered', async ({ page }) => {
    let dialogFired = false;
    page.on('dialog', () => {
      dialogFired = true;
    });

    await page.fill('#pattern-numbers', '42');
    await page.click('#convert-btn');

    await expect(page.locator('#convert-error')).toHaveClass(/visible/);
    expect(dialogFired).toBeFalsy();
  });

  test('Remember gauge checkbox', async ({ page }) => {
    await page.fill('#pattern-stitches', '14');
    await page.fill('#pattern-rows', '16');
    await page.fill('#your-stitches', '16');
    await page.fill('#your-rows', '18');

    await page.check('#remember-gauge');
    await page.reload();

    await expect(page.locator('#pattern-stitches')).toHaveValue('14');
    await expect(page.locator('#pattern-rows')).toHaveValue('16');
    await expect(page.locator('#your-stitches')).toHaveValue('16');
    await expect(page.locator('#your-rows')).toHaveValue('18');
  });
});
