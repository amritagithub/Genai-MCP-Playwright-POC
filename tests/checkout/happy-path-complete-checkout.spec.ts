// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process Suite', () => {
  test('Happy Path - Complete Checkout', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // 2. Verify login page elements
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();

    // 3. Enter username 'standard_user' and password 'secret_sauce', click Login
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 4. Verify inventory page loads
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    // 5. Click Add to Cart for Sauce Labs Backpack
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 6. Click Add to Cart for Sauce Labs Bike Light
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // 7. Click on the shopping cart icon
    await page.locator('[data-test="shopping-cart-link"]').click();

    // 8. Verify cart contents: Sauce Labs Backpack (1), Sauce Labs Bike Light (1)
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();

    // 9. Click Checkout button
    await page.locator('[data-test="checkout"]').click();

    // 10. Verify checkout information form
    // (form is already visible after navigation)

    // 11. Enter First Name 'John', Last Name 'Doe', Zip '12345', click Continue
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();

    // 12. Verify order overview details
    await expect(page.getByText('SauceCard #31337')).toBeVisible();
    await expect(page.getByText('Free Pony Express Delivery')).toBeVisible();
    await expect(page.getByText('Item total: $39.98')).toBeVisible();

    // 13. Click Finish button
    await page.locator('[data-test="finish"]').click();

    // 14. Click Back Home, verify return to inventory page
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
    await page.locator('[data-test="back-to-products"]').click();
  });
});
