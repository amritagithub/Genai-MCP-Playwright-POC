# Command Reference & Quick Actions

## 🎯 Essential Commands

### View Documentation
```bash
# View main README
code README.md

# View quick index
code INDEX.md

# View complete summary
code COMPLETE_SUMMARY.md

# View test report
code TEST_EXECUTION_REPORT.md
```

### Test Execution (After Phase 4)
```bash
# Install dependencies
npm install

# Run all tests
npx playwright test

# Run in headed mode (see browser)
npx playwright test --headed

# Run specific test file
npx playwright test tests/checkout/happy-path.spec.ts

# Run with specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox

# Debug mode (interactive)
npx playwright test --debug

# Run with traces
npx playwright test --trace on
```

### Reporting & Debugging
```bash
# View HTML report
npx playwright show-report

# Get test list
npx playwright test --list

# Generate coverage
npx playwright test --reporters=html

# Run single test by name
npx playwright test -g "should complete checkout"
```

---

## 📖 Documentation Navigation

### Start Here (All Users)
```
1. README.md ...................... Project overview
2. INDEX.md ........................ Quick reference
3. COMPLETE_SUMMARY.md ............ Full details
```

### For Managers/Stakeholders
```
1. COMPLETE_SUMMARY.md ............ What was done
2. TEST_EXECUTION_REPORT.md ....... Results with evidence
```

### For QA/Testers
```
1. INDEX.md ........................ Overview
2. specs/saucedemo-checkout-test-plan.md ... Test scenarios
3. TEST_EXECUTION_REPORT.md ....... Results
```

### For Developers/Automation
```
1. MCP_USAGE_GUIDE.md ............. How MCP works
2. MCP_TESTING_WORKFLOW.md ........ Architecture
3. specs/saucedemo-checkout-test-plan.md ... Test details
```

### For Team Leads
```
1. COMPLETE_SUMMARY.md ............ Status
2. MCP_TESTING_WORKFLOW.md ........ Process
3. MCP_USAGE_GUIDE.md ............. Implementation
```

---

## 🚀 Quick Actions

### I want to understand what was done (5 min)
```
→ Read: INDEX.md
→ Look: Screenshot directory (.playwright-mcp/)
```

### I want full test details (15 min)
```
→ Read: TEST_EXECUTION_REPORT.md
→ Review: Screenshots
→ Check: Acceptance criteria
```

### I want to generate automated tests (Phase 4)
```
→ Read: MCP_USAGE_GUIDE.md (section: test-generator)
→ Use: playwright-test-generator agent
→ Output: tests/checkout/*.spec.ts
```

### I want to run tests locally (Phase 5)
```
$ npm install
$ npx playwright test
→ View report: npx playwright show-report
```

### I want to understand MCP
```
→ Read: MCP_USAGE_GUIDE.md
→ Review: MCP_TESTING_WORKFLOW.md
→ Reference: COMPLETE_SUMMARY.md
```

---

## 📋 File Quick Reference

| File | Purpose | Read Time | Developer | Tester | Manager |
|------|---------|-----------|-----------|--------|---------|
| README.md | Overview | 5 min | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| INDEX.md | Navigation | 5 min | ⭐⭐ | ⭐⭐ | ⭐⭐ |
| COMPLETE_SUMMARY.md | Details | 10 min | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| TEST_EXECUTION_REPORT.md | Results | 15 min | ⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| MCP_TESTING_WORKFLOW.md | Process | 15 min | ⭐⭐⭐ | ⭐ | ⭐ |
| MCP_USAGE_GUIDE.md | Implementation | 20 min | ⭐⭐⭐ | ⭐⭐ | ⭐ |
| saucedemo-checkout-test-plan.md | Test Cases | Ref | ⭐⭐⭐ | ⭐⭐⭐ | ⭐ |

---

## 🎯 Common Tasks

### Task: View test results
```bash
# Read report
code TEST_EXECUTION_REPORT.md

# View screenshots
cd .playwright-mcp
ls -la *.png
```

### Task: Understand what MCP agents do
```bash
# Read guide
code MCP_USAGE_GUIDE.md

# See workflow
code MCP_TESTING_WORKFLOW.md
```

### Task: Generate automated tests
```bash
# Follow instructions in
code MCP_USAGE_GUIDE.md

# Look for section: "Generating Tests for All Scenarios"
# Use: playwright-test-generator agent
```

### Task: Run tests locally
```bash
npm install
npx playwright test --headed
npx playwright show-report
```

### Task: Debug specific test
```bash
npx playwright test tests/checkout/happy-path.spec.ts --debug
```

### Task: Update selectors in failing tests
```bash
# Use playwright-test-healer agent
# Provide: Failing test file
# Get: Updated test with new selectors
```

---

## 💡 Pro Tips

### Tip 1: Always start with README.md
Gives complete context in 5 minutes

### Tip 2: Screenshots are in .playwright-mcp/
Visual evidence of test execution

### Tip 3: Test plan has everything
All scenarios documented in specs/saucedemo-checkout-test-plan.md

### Tip 4: Use --headed for initial runs
See what browser is doing: `npx playwright test --headed`

### Tip 5: Keep tab open while reading
Have README.md open in VS Code panel

### Tip 6: Check Phase status first
See COMPLETE_SUMMARY.md for current phase

---

## 🔍 Finding Things

### Where are the test scenarios?
→ `specs/saucedemo-checkout-test-plan.md`

### Where are the screenshots?
→ `.playwright-mcp/` directory

### Where are test results?
→ `TEST_EXECUTION_REPORT.md`

### Where is MCP documentation?
→ `MCP_USAGE_GUIDE.md` and `MCP_TESTING_WORKFLOW.md`

### Where do I start?
→ `README.md` or `INDEX.md`

### Where is the user story?
→ `user-stories/SCRUM-101-ecommerce-checkout.md`

### Where do I put new tests?
→ `tests/` directory (after Phase 4)

---

## 📊 Project Phases at a Glance

```
Phase 1: Test Planning ............. ✅ DONE
  → playwright-test-planner
  → Output: 12 test scenarios

Phase 2: Manual Testing ............ ✅ DONE
  → MCP Playwright tools
  → Result: 100% pass rate

Phase 3: Documentation ............ ✅ DONE
  → 6 guides generated
  → All phases documented

Phase 4: Test Generation ........... ⏳ READY
  → Use playwright-test-generator
  → Expected: 1-2 hours

Phase 5: Local Execution .......... ⏳ READY
  → Command: npx playwright test
  → Expected: 5-10 minutes

Phase 6: CI/CD Integration ........ ⏳ OPTIONAL
  → GitHub Actions setup
  → Expected: 30 minutes
```

---

## 🎓 Learning Paths

### Path 1: Quick Understanding (20 min)
```
1. README.md (5 min)
2. INDEX.md (5 min)
3. Look at screenshots (5 min)
4. COMPLETE_SUMMARY.md (5 min)
Done!
```

### Path 2: Full Comprehension (60 min)
```
1. README.md (5 min)
2. COMPLETE_SUMMARY.md (10 min)
3. TEST_EXECUTION_REPORT.md (15 min)
4. MCP_TESTING_WORKFLOW.md (15 min)
5. MCP_USAGE_GUIDE.md (20 min)
Done! You understand everything
```

### Path 3: Implementation Ready (45 min)
```
1. INDEX.md (5 min)
2. MCP_USAGE_GUIDE.md (30 min)
3. specs/saucedemo-checkout-test-plan.md (10 min)
Done! Ready to generate tests
```

---

## ✨ Success Checklist

After reading documentation, you should be able to:

- [ ] Explain what MCP is
- [ ] Describe the three phases completed
- [ ] Point to test results (100% pass rate)
- [ ] Find and view screenshots
- [ ] Understand next steps (Phase 4)
- [ ] Know where test scenarios are
- [ ] Identify MCP agents used
- [ ] Navigate project structure

**If you checked all boxes, you're ready!** ✅

---

## 🆘 Need Help?

### Question: What is MCP?
**Answer:** → Read [MCP_USAGE_GUIDE.md](MCP_USAGE_GUIDE.md) "What is MCP?" section

### Question: What were the test results?
**Answer:** → Read [TEST_EXECUTION_REPORT.md](TEST_EXECUTION_REPORT.md) "Test Results" section

### Question: How do I generate automated tests?
**Answer:** → Read [MCP_USAGE_GUIDE.md](MCP_USAGE_GUIDE.md) "Generating Tests" section

### Question: Where do I find the test plan?
**Answer:** → [specs/saucedemo-checkout-test-plan.md](specs/saucedemo-checkout-test-plan.md)

### Question: What's the file structure?
**Answer:** → Read [INDEX.md](INDEX.md) "File Structure" section

### Question: What's next?
**Answer:** → Read [COMPLETE_SUMMARY.md](COMPLETE_SUMMARY.md) "Next Steps" section

---

## 🎯 Your Next Action

**Choose one:**

1. **Read introduction** → [README.md](README.md)
2. **Learn process** → [MCP_TESTING_WORKFLOW.md](MCP_TESTING_WORKFLOW.md)
3. **See results** → [TEST_EXECUTION_REPORT.md](TEST_EXECUTION_REPORT.md)
4. **Understand MCP** → [MCP_USAGE_GUIDE.md](MCP_USAGE_GUIDE.md)
5. **Get overview** → [INDEX.md](INDEX.md)

---

**Document Version:** 1.0  
**Created:** 2026-03-18  
**Status:** ✅ REFERENCE GUIDE COMPLETE

