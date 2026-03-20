// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process Suite', () => {
  test('Navigation - Back from Cart', async ({ page }) => {
    // 1. Add items, go to cart
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    await page.locator('[data-test="shopping-cart-link"]').click();

    // 2. Click Continue Shopping
    await page.locator('[data-test="continue-shopping"]').click();

    // 3. Verify inventory page
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.getByText('Products')).toBeVisible();
  });
});
