# SauceDemo E-commerce Checkout Test Plan

## Application Overview

Comprehensive test plan for the e-commerce checkout process on SauceDemo, covering happy path, negative scenarios, edge cases, navigation flow, and UI validation based on user story SCRUM-101.

## Test Scenarios

### 1. Checkout Process Suite

**Seed:** `tests/seed.spec.ts`

#### 1.1. Happy Path - Complete Checkout

**File:** `tests/checkout/happy-path-complete-checkout.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com
    - expect: User is on the login page
  2. Verify login page elements
    - expect: Login form is displayed with username and password fields
  3. Enter username 'standard_user' and password 'secret_sauce', click Login
    - expect: User is logged in and redirected to inventory page
  4. Verify inventory page loads
    - expect: Products are displayed with Add to Cart buttons
  5. Click Add to Cart for Sauce Labs Backpack
    - expect: Item is added to cart, button changes to Remove, cart badge shows 1
  6. Click Add to Cart for Sauce Labs Bike Light
    - expect: Second item added, cart badge shows 2
  7. Click on the shopping cart icon
    - expect: Cart page displays items with QTY, descriptions, prices, Remove buttons, Continue Shopping and Checkout buttons
  8. Verify cart contents: Sauce Labs Backpack (1), Sauce Labs Bike Light (1)
    - expect: Cart shows correct items and quantities
  9. Click Checkout button
    - expect: User navigates to Checkout: Your Information page
  10. Verify checkout information form
    - expect: Form displays First Name, Last Name, Zip/Postal Code fields, Cancel and Continue buttons
  11. Enter First Name 'John', Last Name 'Doe', Zip '12345', click Continue
    - expect: User proceeds to Checkout: Overview page
  12. Verify order overview details
    - expect: Overview shows items, payment info (SauceCard #31337), shipping info (Free Pony Express Delivery!), item total $39.98, tax $3.20, total $43.18, Cancel and Finish buttons
  13. Click Finish button
    - expect: User navigates to Checkout: Complete! page with success message 'Thank you for your order!' and Back Home button
  14. Click Back Home, verify return to inventory page
    - expect: Cart is empty, user can start new purchase

#### 1.2. Cart Review - View and Modify Cart

**File:** `tests/checkout/cart-review-modify.spec.ts`

**Steps:**
  1. Perform login as in happy path
    - expect: User logged in on inventory page
  2. Add Sauce Labs Backpack and Bike Light to cart
    - expect: Items added to cart
  3. Navigate to cart
    - expect: Cart page shows items
  4. Click Remove for Sauce Labs Backpack
    - expect: Item removed, cart badge updates to 1
  5. Click Continue Shopping
    - expect: User returns to inventory page
  6. Verify navigation back to products
    - expect: Inventory page displayed

#### 1.3. Checkout Information Validation - Empty Fields

**File:** `tests/checkout/checkout-info-validation-empty.spec.ts`

**Steps:**
  1. Add items to cart, navigate to cart, click Checkout
    - expect: User on checkout information page
  2. Leave all fields empty, click Continue
    - expect: Error messages displayed for required fields
  3. Verify error message for First Name
    - expect: Error: First Name is required
  4. Verify error message for Last Name
    - expect: Error: Last Name is required
  5. Verify error message for Zip/Postal Code
    - expect: Error: Postal Code is required

#### 1.4. Checkout Information Validation - Partial Data

**File:** `tests/checkout/checkout-info-validation-partial.spec.ts`

**Steps:**
  1. Add items, go to checkout
    - expect: User on checkout information page
  2. Enter First Name 'John', leave Last Name and Zip empty, click Continue
    - expect: Error for missing Last Name
  3. Verify error messages for Last Name and Postal Code
    - expect: Error for missing Zip

#### 1.5. Order Overview - Cancel Order

**File:** `tests/checkout/order-overview-cancel.spec.ts`

**Steps:**
  1. Add items, fill checkout info with valid data, proceed to overview
    - expect: User on order overview page
  2. Click Cancel button
    - expect: User returns to cart page
  3. Verify items still in cart
    - expect: Cart contents unchanged

#### 1.6. Navigation - Back from Cart

**File:** `tests/checkout/navigation-back-from-cart.spec.ts`

**Steps:**
  1. Add items, go to cart
    - expect: User on cart page
  2. Click Continue Shopping
    - expect: User returns to inventory
  3. Verify inventory page
    - expect: Can add more items or modify cart

#### 1.7. Edge Case - Single Item Checkout

**File:** `tests/checkout/single-item-checkout.spec.ts`

**Steps:**
  1. Add only one item (e.g., Sauce Labs Backpack), complete checkout
    - expect: Similar to happy path but with one item
  2. Verify item total $29.99, tax ~$2.40, total ~$32.39
    - expect: Totals calculated correctly for single item

#### 1.8. Edge Case - All Items Checkout

**File:** `tests/checkout/max-items-checkout.spec.ts`

**Steps:**
  1. Click Add to Cart for all products
    - expect: Add all 6 products
  2. Go to cart, verify 6 items
    - expect: Cart shows all items
  3. Proceed through checkout, verify totals
    - expect: Complete checkout successfully

#### 1.9. UI Validation - Prices and Calculations

**File:** `tests/checkout/ui-validation-prices.spec.ts`

**Steps:**
  1. On inventory, verify Sauce Labs Backpack $29.99, Bike Light $9.99
    - expect: Prices match expected values
  2. Add items, go to cart, check prices
    - expect: Cart shows correct individual prices
  3. Proceed to overview, verify calculations (tax 8% of subtotal)
    - expect: Overview shows correct subtotal, tax, total

#### 1.10. Navigation - Cancel from Checkout Info

**File:** `tests/checkout/navigation-cancel-checkout-info.spec.ts`

**Steps:**
  1. Add items, go to checkout
    - expect: User on checkout info page
  2. Click Cancel button
    - expect: User returns to cart
  3. Verify cart contents
    - expect: Cart unchanged

#### 1.11. Negative - Attempt Checkout with Empty Cart

**File:** `tests/checkout/empty-cart-checkout-attempt.spec.ts`

**Steps:**
  1. Login
    - expect: User logged in
  2. Attempt to navigate directly to cart or checkout (if possible) or verify no checkout button without items
    - expect: Cannot access checkout without items

#### 1.12. Negative - Invalid Login Credentials

**File:** `tests/checkout/invalid-login.spec.ts`

**Steps:**
  1. Enter invalid username/password, click Login
    - expect: Error message for invalid credentials
  2. Verify error message 'Epic sadface: Username and password do not match any user in this service'
    - expect: Login fails with error
