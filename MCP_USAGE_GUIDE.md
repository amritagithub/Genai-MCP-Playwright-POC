# MCP Server Configuration & Usage Guide

## Overview
This guide explains how to use the MCP (Model Context Protocol) servers and agents for automated end-to-end testing of the e-commerce checkout process.

---

## What is MCP?

MCP enables communication between VS Code Copilot and specialized agents/servers that provide:
- **Test Planning:** Analyze requirements and create test plans
- **Test Generation:** Create automated test scripts
- **Test Healing:** Debug and fix failing tests
- **Browser Automation:** Interact with web applications

---

## Available MCP Agents for Testing

### 1. playwright-test-planner
**Purpose:** Creates comprehensive test plans for web applications

**When to Use:**
- Starting a new testing project
- Need to understand application workflows
- Creating test scenarios from user stories

**How It Works:**
```
User Story → Agent Analyzes App → Creates Test Plan
(Input)     (Exploration)       (Output: .md file)
```

**Example:**
```
Use this agent when you need: Create test plan for SCRUM-101
Description: Analyze e-commerce checkout application and create test scenarios
Input: User story (SCRUM-101-ecommerce-checkout.md), Application URL
Output: specs/saucedemo-checkout-test-plan.md
```

**Current Output:**
- File: `specs/saucedemo-checkout-test-plan.md`
- Contains: 12 test scenarios covering happy path, negative cases, edge cases

---

### 2. playwright-test-generator
**Purpose:** Creates automated Playwright test scripts

**When to Use:**
- After test plan is created
- Need to automate specific test scenarios
- Building test suite for CI/CD

**How It Works:**
```
Test Plan → Agent Generates Code → .spec.ts files
(Input)     (Script Creation)    (Output)
```

**Example Usage:**
```
Agent: playwright-test-generator
Task: Generate automated test for happy path checkout
Input: 
  - Test Suite: "Checkout Process"
  - Test Name: "should complete checkout successfully"
  - Test File: "tests/checkout/happy-path.spec.ts"
  - Seed File: "tests/seed.spec.ts"
Output: Automated Playwright test script
```

---

### 3. playwright-test-healer
**Purpose:** Debugs and fixes failing tests

**When to Use:**
- Tests fail due to UI changes
- Element locators need updating
- Test assertions need adjustment

**How It Works:**
```
Failing Test → Agent Analyzes → Fixed Test Script
(Input)        (Debug)         (Output)
```

---

## MCP Browser Tools Stack

### Navigation Tools
```javascript
// Navigate to URL
mcp_playwright_browser_navigate("https://www.saucedemo.com")

// Go back to previous page
mcp_playwright_browser_navigate_back()
```

### Interaction Tools
```javascript
// Click element
mcp_playwright_browser_click(elementRef)

// Type text
mcp_playwright_browser_type(elementRef, "text_to_enter")

// Select dropdown option
mcp_playwright_browser_select_option(elementRef, ["value"])

// Run custom JavaScript
mcp_playwright_browser_run_code("async (page) => { ... }")
```

### Verification Tools
```javascript
// Take screenshot
mcp_playwright-te_browser_take_screenshot("filename.png")

// Get accessibility snapshot
mcp_playwright-te_browser_snapshot()

// Evaluate expression
mcp_playwright_browser_evaluate("() => { return expression; }")
```

---

## Workflow: Complete MCP Testing Process

### Phase 1: Analysis & Planning
```
1. Read user story (SCRUM-101)
2. Send to playwright-test-planner agent
3. Receive comprehensive test plan
4. Review scenarios and acceptance criteria
```

**Files:**
- Input: `user-stories/SCRUM-101-ecommerce-checkout.md`
- Output: `specs/saucedemo-checkout-test-plan.md`

---

### Phase 2: Manual Exploration
```
1. Use MCP browser tools to manually test application
2. Navigate through checkout flow
3. Capture screenshots at key steps
4. Verify UI elements and workflows
5. Document observations
```

**Tools Used:**
- `mcp_playwright_browser_navigate`
- `mcp_playwright_browser_type`
- `mcp_playwright_browser_click`
- `mcp_playwright-te_browser_take_screenshot`

**Output:** `TEST_EXECUTION_REPORT.md`

---

### Phase 3: Automated Test Creation
```
1. For each test scenario in test plan:
   a. Send to playwright-test-generator
   b. Generate .spec.ts file
   c. Review generated code
   d. Adjust if needed

2. Organize tests:
   - tests/checkout/*.spec.ts
   - tests/cart/*.spec.ts
   - tests/auth/*.spec.ts
```

**Command Examples:**
```bash
# Run all tests
npx playwright test

# Run specific test suite
npx playwright test tests/checkout/

# Run in headed mode (see browser)
npx playwright test --headed

# Run in debug mode
npx playwright test --debug
```

---

### Phase 4: Test Execution & Reporting
```
1. Execute automated test suite
2. Collect test results
3. Generate HTML report
4. Identify failures
5. Send failures to playwright-test-healer for fixing
```

**Configuration:** `playwright.config.js`

---

## Current Project Status

### ✅ Completed Phases
- [x] Phase 1: Test Planning (with playwright-test-planner)
- [x] Phase 2: Manual Exploration (with MCP browser tools)
- [x] Phase 3: Documentation (TEST_EXECUTION_REPORT.md)

### ⏳ Ready for Next Phases
- [ ] Phase 4: Automated Test Generation (ready to use playwright-test-generator)
- [ ] Phase 5: Local Test Execution (using npx playwright test)
- [ ] Phase 6: CI/CD Integration

---

## How to Generate Automated Tests

### Using Playwright Test Generator Agent

**Step 1: Prepare Test Details**
```
Test Suite: Checkout Process Suite
Test Name: Happy Path - Complete Checkout
Test File: tests/checkout/happy-path-complete-checkout.spec.ts
Seed File: tests/seed.spec.ts
Test Plan Reference: specs/saucedemo-checkout-test-plan.md
```

**Step 2: Send to Agent**
```
Agent: playwright-test-generator
Task Description: Generate automated test for happy path checkout scenario
Include steps from test plan and expected assertions
```

**Step 3: Review Generated Code**
- Check test structure
- Verify element selectors
- Review assertions
- Test with `npx playwright test --debug`

**Step 4: Commit to Repository**
- Add to tests/ folder
- Update test suite configuration
- Create PR for review

---

## Example: Generating Tests for All Scenarios

```yaml
Scenarios to Generate:
1.1: Happy Path - Complete Checkout
     → tests/checkout/happy-path-complete-checkout.spec.ts

1.2: Cart Review - View and Modify
     → tests/checkout/cart-review-modify.spec.ts

1.3: Validation - Empty Fields
     → tests/checkout/checkout-info-validation-empty.spec.ts

1.4: Validation - Partial Data
     → tests/checkout/checkout-info-validation-partial.spec.ts

1.5: Order Overview - Cancel Order
     → tests/checkout/order-overview-cancel.spec.ts

1.6: Navigation - Back from Cart
     → tests/checkout/navigation-back-from-cart.spec.ts

1.7: Edge Case - Single Item
     → tests/checkout/single-item-checkout.spec.ts

1.8: Edge Case - All Items
     → tests/checkout/max-items-checkout.spec.ts

1.9: UI Validation - Prices
     → tests/checkout/ui-validation-prices.spec.ts

1.10: Navigation - Cancel Checkout
      → tests/checkout/navigation-cancel-checkout-info.spec.ts

1.11: Negative - Empty Cart
      → tests/checkout/empty-cart-checkout-attempt.spec.ts

1.12: Negative - Invalid Login
      → tests/checkout/invalid-login.spec.ts
```

---

## Test Execution Examples

### Local Development
```bash
# Run tests in headed mode (watch browser)
npx playwright test --headed

# Run specific test file
npx playwright test tests/checkout/happy-path-complete-checkout.spec.ts

# Debug single test
npx playwright test -g "should complete checkout successfully" --debug

# Run with trace
npx playwright test --trace on

# View test report
npx playwright show-report
```

### CI/CD Pipeline
```bash
# Run in CI mode (headless, with screenshots on failure)
npx playwright test --reporter=html

# Generate coverage report
npx playwright test --reporter=json > test-results.json
```

---

## Integration Points

### VS Code
- Playwright extension for inline test execution
- Test Explorer view for organizing tests
- Integrated debugging

### GitHub Actions (Optional)
```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npx playwright install
      - run: npx playwright test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Troubleshooting

### Issue: Tests fail with "Element not found"
**Solution:** Use playwright-test-healer agent
```
Send failing test to agent → Agent updates selectors → Fixed test
```

### Issue: Application state not cleared between tests
**Solution:** Use seed file
```javascript
// tests/seed.spec.ts
test.beforeEach(async ({ page }) => {
  await loginAndResetState(page);
});
```

### Issue: Tests timeout
**Solution:** Increase timeout in playwright.config.js
```javascript
timeout: 30 * 1000  // 30 seconds
```

---

## Best Practices

### 1. Use Page Objects Pattern
```javascript
class CheckoutPage {
  constructor(page) { this.page = page; }
  
  async enterFirstName(name) { ... }
  async enterLastName(name) { ... }
  async continueCheckout() { ... }
}
```

### 2. Keep Tests Independent
- Each test should be runnable in isolation
- Use seed file for setup
- Use logout/cleanup in teardown

### 3. Use Data-Test Attributes
```html
<!-- HTML -->
<button data-test="checkout">Checkout</button>

<!-- Test -->
page.locator('[data-test="checkout"]').click()
```

### 4. Organize by Feature
```
tests/
├── checkout/
│   ├── happy-path.spec.ts
│   ├── validation.spec.ts
│   └── negative.spec.ts
├── cart/
│   └── cart-operations.spec.ts
└── auth/
    └── login.spec.ts
```

---

## Resources

### Documentation
- [Playwright Official Docs](https://playwright.dev)
- [MCP Documentation](https://modelcontextprotocol.io)
- [Test Plan](specs/saucedemo-checkout-test-plan.md)
- [Execution Report](TEST_EXECUTION_REPORT.md)

### Configuration Files
- `playwright.config.js` - Test configuration
- `package.json` - Dependencies and scripts
- `tests/seed.spec.ts` - Test setup

### Generated Files
- `specs/saucedemo-checkout-test-plan.md` - Test scenarios
- `TEST_EXECUTION_REPORT.md` - Manual test results
- `MCP_TESTING_WORKFLOW.md` - Workflow overview

---

## Next Steps

1. ✅ Phase 1-3 Complete: Planning, exploration, documentation done
2. ⏳ **Ready:** Use playwright-test-generator to create tests
3. ⏳ Execute: Run `npx playwright test` locally
4. ⏳ Integrate: Add to CI/CD pipeline
5. ⏳ Report: Generate HTML test reports

---

## Contact & Support

For questions about:
- **Test Planning:** Check `QAEnd2EndPromptFile.md`
- **Test Execution:** Review `TEST_EXECUTION_REPORT.md`
- **Automation:** See test examples in `tests/`

---

**Document Version:** 1.0  
**Last Updated:** 2026-03-18  
**Status:** ✅ ACTIVE - Ready for Phase 4

