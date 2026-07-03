import { test, expect } from '@playwright/test';

test.describe('Pattern Size Calculator UI Tests', () => {
  test.use({ permissions: ['clipboard-write'] });

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4321/pattern-size-calculator');
  });

  test('Construction warning — straight', async ({ page }) => {
    await page.locator('#construction-type').selectOption('straight');
    const warning = page.locator('#construction-warning');
    await expect(warning).toBeVisible();
    await expect(warning).toHaveClass(/cw-green/);
    await expect(warning).toContainText('Safe to Scale');
  });

  test('Construction warning — raglan', async ({ page }) => {
    await page.locator('#construction-type').selectOption('raglan');
    const warning = page.locator('#construction-warning');
    await expect(warning).toContainText('Scale With Caution');
    await expect(warning).toHaveClass(/cw-yellow/);
  });

  test('Construction warning — set-in sleeves', async ({ page }) => {
    await page.locator('#construction-type').selectOption('set-in');
    const warning = page.locator('#construction-warning');
    await expect(warning).toContainText('Not Recommended');
    await expect(warning).toHaveClass(/cw-red/);
  });

  test('Construction warning — hidden by default', async ({ page }) => {
    const warning = page.locator('#construction-warning');
    await expect(warning).not.toHaveClass(/visible/);
  });

  test('Gauge inputs update multipliers', async ({ page }) => {
    await page.locator('#pattern-stitches').fill('20');
    await page.locator('#pattern-rows').fill('28');
    await page.locator('#your-stitches').fill('22');
    await page.locator('#your-rows').fill('30');
    
    await expect(page.locator('#stitch-multiplier')).toHaveText('0.909');
    await expect(page.locator('#row-multiplier')).toHaveText('0.933');
  });

  test('Measurement table auto-calculates', async ({ page }) => {
    await page.locator('#pattern-stitches').fill('20');
    await page.locator('#pattern-rows').fill('28');
    await page.locator('#your-stitches').fill('22');
    await page.locator('#your-rows').fill('30');

    // First row original input
    const firstRowInput = page.locator('.measurements-table tbody tr').first().locator('.num-input');
    const firstRowResult = page.locator('.measurements-table tbody tr').first().locator('.scaled-value');
    const firstRowSelect = page.locator('.measurements-table tbody tr').first().locator('.type-select');

    await firstRowInput.fill('40');
    await expect(firstRowResult).toHaveText('36.36');

    await firstRowSelect.selectOption('row');
    await expect(firstRowResult).toHaveText('37.33');
  });

  test('Add row button', async ({ page }) => {
    const rows = page.locator('.measurements-table tbody tr');
    const initialCount = await rows.count();
    
    await page.locator('#add-row-btn').click();
    await expect(rows).toHaveCount(initialCount + 1);
    
    const newRowInput = rows.last().locator('.num-input');
    await expect(newRowInput).toHaveValue('');
  });

  test('Delete row button', async ({ page }) => {
    const rows = page.locator('.measurements-table tbody tr');
    const initialCount = await rows.count();
    
    await rows.first().locator('.delete-btn').click();
    await expect(rows).toHaveCount(initialCount - 1);
  });

  test('Gauge difference card hidden initially', async ({ page }) => {
    const card = page.locator('#gauge-diff-card');
    await expect(card).not.toHaveClass(/visible/);
  });

  test('Gauge difference card shows after gauge entry', async ({ page }) => {
    await page.locator('#pattern-stitches').fill('20');
    await page.locator('#pattern-rows').fill('28');
    await page.locator('#your-stitches').fill('22');
    await page.locator('#your-rows').fill('30');

    const card = page.locator('#gauge-diff-card');
    await expect(card).toHaveClass(/visible/);
    
    const box = page.locator('#diff-box');
    await expect(box).toHaveClass(/diff-green/);
    await expect(box).toContainText('2.6%');
    
    await expect(page.locator('#width-scale-pct')).toHaveText('90.9%');
    await expect(page.locator('#length-scale-pct')).toHaveText('93.3%');
  });

  test('Single measurement calculator', async ({ page }) => {
    await page.locator('#pattern-stitches').fill('20');
    await page.locator('#pattern-rows').fill('28');
    await page.locator('#your-stitches').fill('22');
    await page.locator('#your-rows').fill('30');

    await page.locator('#single-original').fill('36');
    await page.locator('#single-type').selectOption('stitch');
    await expect(page.locator('#single-result')).toHaveText('32.73');

    await page.locator('#single-type').selectOption('row');
    await expect(page.locator('#single-result')).toHaveText('33.60');
  });

  test('No alert on missing gauge', async ({ page }) => {
    let alertFired = false;
    page.on('dialog', () => { alertFired = true; });

    // The single calc should show em dash instead of alerting
    await page.locator('#single-original').fill('36');
    await expect(page.locator('#single-result')).toHaveText('—');
    
    expect(alertFired).toBe(false);
  });

  test('Copy results button', async ({ page }) => {
    await page.locator('#pattern-stitches').fill('20');
    await page.locator('#pattern-rows').fill('28');
    await page.locator('#your-stitches').fill('22');
    await page.locator('#your-rows').fill('30');
    await page.locator('.measurements-table tbody tr').first().locator('.num-input').fill('40');

    const copyBtn = page.locator('#copy-results-btn');
    await copyBtn.click();
    await expect(copyBtn).toContainText('Copied! ✓');
  });
});
