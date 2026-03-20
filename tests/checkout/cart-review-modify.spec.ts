// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process Suite', () => {
  test('Cart Review - View and Modify Cart', async ({ page }) => {
    // 1. Perform login as in happy path
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 2. Add Sauce Labs Backpack and Bike Light to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // 3. Navigate to cart
    await page.locator('[data-test="shopping-cart-link"]').click();

    // 4. Click Remove for Sauce Labs Backpack
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    // 5. Click Continue Shopping
    await page.locator('[data-test="continue-shopping"]').click();

    // 6. Verify navigation back to products
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  });
});
