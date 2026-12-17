# AGENTS.md

Playwright + TypeScript E2E tests for https://www.saucedemo.com. This folder is the repository root; open it as the VS Code workspace so the agents and skills below load.

## Layout

- `features/` – Gherkin scenarios
- `src/` – steps, page objects, fixtures, data, config, a11y helpers
- `.github/agents/` – custom agent definitions
- `.github/skills/` – reusable procedures (one folder with `SKILL.md` each)
- `.github/copilot-instructions.md` – shared Copilot instructions

## Conventions

- Run commands from the repository root.
- Windows + PowerShell. If `node`, `git` or `gh` is not on PATH, the per-user installs are under `%LOCALAPPDATA%\Programs` (`nodejs`, `MinGit\cmd`, `gh\bin`); restart terminals after installing.
- Don't commit or edit generated output: `node_modules/`, `playwright-report/`, `test-results/`.
- Keep changes surgical; run the relevant tests before reporting done.

## Testing

- Run: `npm test` (runs `bddgen` then `playwright test`)
- Report: `npx playwright show-report`
- Approach: BDD with `playwright-bdd`. Scenarios are Gherkin `features/*.feature`; steps in `src/steps/*.steps.ts` use `createBdd(test)` from `src/fixtures` and only call page objects. `.features-gen/` is generated (git-ignored).
- Structure: `features` (Gherkin), `src/steps` (step definitions), `src/pages` (page objects + `components/`), `src/fixtures` (page-object fixtures), `src/data` (users, cart item type), `src/config/env.ts` (typed `.env` loader).
- Config/credentials live in `.env` (git-ignored); copy `.env.example` to create it. Add new vars to both and to `env.ts`. Features refer to users by role ("standard", "locked out"), never real credentials.
- Import `test` from `src/fixtures`, not `@playwright/test`.
- Locators use `data-test` via `testIdAttribute`; prefer `getByTestId` and role-based locators.
- Tag scenarios `@positive`, `@negative`, `@e2e`, `@smoke`; tests must be independent and parallel-safe.
- Projects: `chromium`, `firefox`, `webkit`, `mobile-chrome` (Pixel 7), `mobile-safari` (iPhone 14). `@mobile` scenarios run only on the mobile projects. Run one with `--project=<name>` or `npm run test:desktop|test:mobile|test:firefox|test:webkit`.
- Visual: `features/visual.feature` (`@visual`) compares pages to baselines in `snapshots/<platform>/<project>/`. Windows baselines (`snapshots/win32/`) are git-ignored and local; Linux baselines (`snapshots/linux/`) are committed and used by CI. Create or refresh the Windows ones with `npm run test:update-snapshots`; run with `npm run test:visual`. Retake the Linux ones with the manual CI run `update_snapshots` (see the `update-visual-baselines` skill).
- Flakiness: page-object actions must wait for their effect (e.g. `addToCart` waits for the Remove button). Verify new visual checks with `--repeat-each`.
- Accessibility: `features/accessibility.feature` (`@a11y`) runs axe (`@axe-core/playwright`, WCAG 2.0/2.1 A and AA) via `src/a11y/axe.ts` on `chromium` and `mobile-chrome` only. Run with `npm run test:a11y`. Existing app violations go in `src/a11y/knownIssues.ts` (rule, pages, reason); anything not listed fails. The full axe result is attached to each test in the report.
- Keyboard: `features/keyboard.feature` (`@a11y @keyboard`) drives the app with Tab/Enter/Space/Escape via `KeyboardComponent` on `chromium` only. Run with `npm run test:keyboard`. Known app gaps are tagged `@fail` (expected to fail; the run fails once the app is fixed, so remove the tag then). Don't assert behaviour that is non-deterministic in the app (e.g. focus return after closing the menu).
- Responsive: `features/responsive-pages.feature` (`@responsive`) opens each of the 9 screens with `the user is viewing the "<page>" screen` (journeys live in `src/steps/responsive.steps.ts` and `src/journeys.ts`) and checks `the screen should be usable`: no horizontal scroll, no control outside the screen, main action reachable. It runs on `chromium` and the mobile projects at their native size; `@reflow` (320px, a replacement for the old reflow feature) and `@resize` (tablet, phone in landscape) run on `chromium` only; tap-target size runs on `@mobile`. Named screen sizes live in `responsive.steps.ts`. Run with `npm run test:responsive` or `npm run test:reflow`. Checks skip `aria-hidden` content such as the closed side menu.
- Typecheck: `npm run typecheck`.
- CI: `.github/workflows/e2e.yml` (nightly 02:00 UTC, push to `main`, manual). One job per project runs in the official Playwright container (`mcr.microsoft.com/playwright:v<installed version>-noble`, so browsers and fonts never depend on the runner) and includes `@visual`. When a screenshot differs, the `visual-notice` job writes a run summary and a commit comment that explain how to retake the baselines. CI config comes from repository variables and the `USER_PASSWORD` secret, not `.env`. Scheduled runs only fire from the default branch and use their own queue (`nightly`), so they run in parallel with manual and push runs and are never delayed or dropped by them. Other runs on the same branch are queued, not cancelled: a manual run and a push run never cancel each other. GitHub keeps only one waiting run per queue, so if a third run is triggered while one is running and one is waiting, the waiting one is dropped.
