---
name: run-and-report-tests
description: Run the Playwright suite on Windows with the right Node PATH and report results per project. Use when asked to run tests or check that everything passes.
---

# Run and report tests

1. Run from the repository root. If `node` is not on PATH, add the per-user install first:
   ```powershell
   $env:Path="$env:LOCALAPPDATA\Programs\nodejs;$env:Path"; npm test
   ```
   `npm test` runs `bddgen` then `playwright test`. Always use it instead of bare `npx playwright test`, so features are regenerated.
2. Narrow runs with scripts: `npm run test:chromium|firefox|webkit|desktop|mobile|visual|a11y|keyboard|reflow|responsive`.
3. Quote tags in PowerShell: `--grep '@visual'`. An unquoted `@visual` is treated as a variable and fails.
4. Run `npm run typecheck` as well.
5. Report concisely: total passed/failed, the failing scenario names with the first error line, and which projects were affected.
6. To open the report: `npx playwright show-report --port 9323` (run it detached; stop it when finished).

Notes: `.env` must exist (copy `.env.example`). `@a11y` runs on chromium and mobile-chrome only; `@keyboard` on chromium only; `@reflow` and `@resize` on chromium only; `@responsive` on chromium and the mobile projects; `@mobile` on the mobile projects only, so test counts differ by project.
