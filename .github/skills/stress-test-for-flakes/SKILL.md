---
name: stress-test-for-flakes
description: Detect and diagnose flaky Playwright tests with repeat runs. Use after adding tests, especially visual ones, or when a test fails intermittently.
---

# Stress test for flakes

A flaky test passes and fails on different runs with no code change.

1. Repeat the affected tests, writing output to a file because it is long:
   ```powershell
   npx playwright test --grep 'Checkout overview' --repeat-each=50 --reporter=line > $env:TEMP\stress.txt 2>&1
   Select-String $env:TEMP\stress.txt -Pattern '^\s+\d+ (passed|failed|flaky)'
   ```
   Use at least 10 repeats for new tests and 100 or more when chasing a rare failure (1 in 500 happens).
2. Read the error, `error-context.md` and the `*-actual.png` / `*-expected.png` images under `test-results/`.
3. Known causes and fixes seen in this project:
   - Next step ran before the click took effect: make the page-object action wait for its effect (Remove button appears).
   - Form input wiped by a re-render: fill all fields and retry until every value holds (`expect(...).toPass()`).
   - Full-page screenshot height varies on emulated iPhone: capture the viewport only on `mobile-safari`.
   - Focus position after closing the menu varies in the app: don't assert it.
4. Never use fixed sleeps or bigger timeouts as the fix, and never loosen visual thresholds to hide a difference.
5. Confirm with a high repeat count, then a full `npm test` run twice.
