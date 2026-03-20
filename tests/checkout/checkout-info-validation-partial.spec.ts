// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process Suite', () => {
  test('Checkout Information Validation - Partial Data', async ({ page }) => {
    // 1. Add items, go to checkout
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();

    // 2. Enter First Name 'John', leave Last Name and Zip empty, click Continue
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="continue"]').click();

    // 3. Verify error messages for Last Name and Postal Code
    await expect(page.getByText('Error: Last Name is required')).toBeVisible();
    
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="continue"]').click();
    
    await expect(page.getByText('Error: Postal Code is required')).toBeVisible();
  });
});
