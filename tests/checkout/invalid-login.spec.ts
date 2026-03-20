// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process Suite', () => {
  test('Negative - Invalid Login Credentials', async ({ page }) => {
    // 1. Enter invalid username/password, click Login
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('invalid_user');
    await page.locator('[data-test="password"]').fill('invalid_password');
    await page.locator('[data-test="login-button"]').click();

    // 2. Verify error message
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
  });
});
