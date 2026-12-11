---
name: add-known-issue
description: Record a known application accessibility gap, either as an axe known issue or an expected-failure @fail scenario.
---

# Add a known issue

Use this when the app under test has a real defect that we document instead of hiding.

## Axe violation
Add an entry to `src/a11y/knownIssues.ts`:
```ts
{ rule: 'color-contrast', pages: ['login'], reason: 'Low contrast on placeholder text; reported to app team' }
```
`pages` are the names used in `the "<name>" page should have no accessibility violations`. Anything not listed still fails.

## Keyboard or behaviour gap
Tag the scenario `@negative @fail` and write it as the behaviour we expect. Playwright then expects it to fail. When the app is fixed the run fails with "Expected to fail, but passed", which is the signal to remove the tag.

## Rules
- Every entry needs a written reason.
- Confirm the gap is real and repeatable first (run it 10 or more times).
- If behaviour is non-deterministic, don't test it; list it as a manual check instead.
- Update the manual-check list in your report.
