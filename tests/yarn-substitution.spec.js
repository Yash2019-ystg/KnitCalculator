import { test, expect } from '@playwright/test';

test.describe('Yarn Substitution Calculator Tests', () => {

  test('Test 1 — Same weight, same fiber', async ({ page }) => {
    await page.goto('http://localhost:4321/yarn-substitution');

    // Original: DK, Wool, 220 yards, 5 skeins
    await page.locator('#orig-weight').selectOption('DK');
    await page.locator('#orig-fiber').selectOption('Wool');
    await page.locator('#orig-yardage').fill('220');
    await page.locator('#orig-skeins').fill('5');

    // Substitute: DK, Wool, 200 yards
    await page.locator('#sub-weight').selectOption('DK');
    await page.locator('#sub-fiber').selectOption('Wool');
    await page.locator('#sub-yardage').fill('200');

    await page.locator('#check-btn').click();

    // Assert the verdict banner color/text matches expected
    // Expected verdict: GREEN "Compatible"
    const banner = page.locator('#verdict-banner');
    await expect(banner).toHaveClass(/green/);
    await expect(page.locator('#verdict-title')).toContainText('Compatible');

    // Expected fiber warning: GREEN "Same fiber family"
    const fiberWarning = page.locator('#fiber-warning');
    await expect(fiberWarning).toHaveClass(/green/);
    await expect(page.locator('#fiber-desc')).toContainText('Same fiber family');

    // Expected yardage: 1100 total yards, 6 skeins needed
    await expect(page.locator('#total-yards-needed')).toHaveText('1100');
    await expect(page.locator('#sub-skeins-needed')).toHaveText('6');
  });

  test('Test 2 — One weight step, fiber mismatch', async ({ page }) => {
    await page.goto('http://localhost:4321/yarn-substitution');

    // Original: Worsted, Wool, 200 yards, 4 skeins
    await page.locator('#orig-weight').selectOption('Worsted');
    await page.locator('#orig-fiber').selectOption('Wool');
    await page.locator('#orig-yardage').fill('200');
    await page.locator('#orig-skeins').fill('4');

    // Substitute: DK, Cotton / Linen / Hemp, 180 yards
    await page.locator('#sub-weight').selectOption('DK');
    await page.locator('#sub-fiber').selectOption('Cotton / Linen / Hemp');
    await page.locator('#sub-yardage').fill('180');

    await page.locator('#check-btn').click();

    // Expected verdict: YELLOW (one step apart)
    const banner = page.locator('#verdict-banner');
    await expect(banner).toHaveClass(/yellow/);
    await expect(page.locator('#verdict-title')).toContainText('Possible — Swatch Required');

    // Expected fiber warning: RED critical mismatch
    const fiberWarning = page.locator('#fiber-warning');
    await expect(fiberWarning).toHaveClass(/red/);
    await expect(page.locator('#fiber-desc')).toContainText('Critical fiber mismatch');

    // Expected yardage base: 800 yards, Math.ceil(800/180) = 5 skeins
    await expect(page.locator('#total-yards-needed')).toHaveText('800');
    await expect(page.locator('#sub-skeins-needed')).toHaveText('5');
    
    // With 10% buffer: Math.ceil(880/180) = 5 skeins
    const bufferStat = page.locator('#buffer-stat');
    await expect(bufferStat).toBeVisible();
    await expect(page.locator('#sub-skeins-buffer')).toHaveText('5');
    await expect(page.locator('#yardage-note')).toBeVisible();
  });

  test('Test 3 — Two steps apart', async ({ page }) => {
    await page.goto('http://localhost:4321/yarn-substitution');

    // Original: Bulky, Acrylic
    await page.locator('#orig-weight').selectOption('Bulky');
    await page.locator('#orig-fiber').selectOption('Acrylic / Nylon');

    // Substitute: DK, Acrylic  
    await page.locator('#sub-weight').selectOption('DK');
    await page.locator('#sub-fiber').selectOption('Acrylic / Nylon');

    await page.locator('#check-btn').click();

    // Expected verdict: RED "Not Recommended"
    const banner = page.locator('#verdict-banner');
    await expect(banner).toHaveClass(/red/);
    await expect(page.locator('#verdict-title')).toContainText('Not Recommended — Too Different');

    // Expected fiber warning: GREEN "Same fiber family"
    const fiberWarning = page.locator('#fiber-warning');
    await expect(fiberWarning).toHaveClass(/green/);
    await expect(page.locator('#fiber-desc')).toContainText('Same fiber family');
  });

  test('Test 4 — Quick yardage calculator standalone', async ({ page }) => {
    await page.goto('http://localhost:4321/yarn-substitution');

    // Total yards: 1000, Sub yards per skein: 150, Buffer: 10%
    await page.locator('#quick-total-yards').fill('1000');
    await page.locator('#quick-sub-yards').fill('150');
    await page.locator('#quick-buffer').fill('10');

    // Exact: 6.67, Rounded: 7
    await expect(page.locator('#quick-exact')).toHaveText('6.67');
    await expect(page.locator('#quick-rounded')).toHaveText('7');

    // With buffer: Math.ceil(1100/150) = 8
    await expect(page.locator('#quick-with-buffer')).toHaveText('8');
  });

});
