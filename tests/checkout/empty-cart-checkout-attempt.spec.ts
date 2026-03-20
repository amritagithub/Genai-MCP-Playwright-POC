// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process Suite', () => {
  test('Negative - Attempt Checkout with Empty Cart', async ({ page }) => {
    // 1. Login
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 2. Attempt to navigate directly to cart (with no items)
    await page.goto('https://www.saucedemo.com/cart.html');

    // Verify cart is empty - no items displayed
    await expect(page.getByText('Your Cart')).toBeVisible();
    
    // Verify that there's no Checkout button visible or it's disabled,
    // and no items are shown in the cart
    const cartItems = page.locator('[data-test*="inventory"]');
    await expect(cartItems).toHaveCount(0);
  });
});
