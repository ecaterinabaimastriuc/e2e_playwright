# e2e_playwright

[![E2E tests](https://github.com/ecaterinabaimastriuc/e2e_playwright/actions/workflows/e2e.yml/badge.svg)](https://github.com/ecaterinabaimastriuc/e2e_playwright/actions/workflows/e2e.yml)

Playwright + TypeScript end-to-end tests for https://www.saucedemo.com, written as BDD scenarios (`playwright-bdd`) with the page object pattern. Conventions for people and agents are in [AGENTS.md](AGENTS.md).

```
e2e_playwright/
├─ features/                              Gherkin scenarios
├─ src/
│  ├─ steps/                              step definitions
│  ├─ pages/                              page objects and components
│  ├─ fixtures/                           page-object fixtures
│  ├─ data/  config/  a11y/               test data, .env loader, axe helpers
├─ .env.example                           template for the local .env
├─ AGENTS.md                              conventions for agents
└─ .github/
   ├─ copilot-instructions.md             shared Copilot instructions
   ├─ agents/                             custom agents
   │  ├─ playwright-tester.agent.md       writes, runs and fixes Playwright tests
   │  ├─ bdd-author.agent.md              Gherkin features and steps
   │  ├─ page-object-builder.agent.md     page objects, components, fixtures
   │  ├─ a11y-auditor.agent.md            axe, keyboard and reflow checks
   │  ├─ flaky-test-investigator.agent.md repeat runs and root-cause fixes
   │  ├─ ci-engineer.agent.md             GitHub Actions workflows
   │  └─ test-reviewer.agent.md           read-only convention review
   └─ skills/                             reusable procedures (SKILL.md each)
      ├─ run-and-report-tests/
      ├─ update-visual-baselines/
      ├─ stress-test-for-flakes/
      ├─ add-known-issue/
      ├─ git-branch-and-merge/
      └─ add-feature-scenario/
```

## Using the agents and skills

Open this folder (the repository root) as the VS Code workspace, and trust it when asked. GitHub Copilot then loads the agents and skills from `.github/` automatically; nothing else to install or configure.

## Tests

Test types: functional (`@positive`, `@negative`, `@e2e`, `@smoke`), visual (`@visual`), mobile (`@mobile`), responsive pages (`@responsive`, with `@reflow` at 320px and `@resize` for tablet and landscape), accessibility (`@a11y` axe scans) and keyboard (`@keyboard`).

Projects: `chromium`, `firefox`, `webkit`, `mobile-chrome` (Pixel 7), `mobile-safari` (iPhone 14).

### Setup

```powershell
npm install
npx playwright install
Copy-Item .env.example .env   # then fill in the values
npm run test:update-snapshots # Windows visual baselines are local (git-ignored); Linux ones live in snapshots/linux and are retaken in CI
```

### Run

```powershell
npm test                      # everything
npm run test:desktop          # chromium, firefox, webkit
npm run test:mobile           # mobile-chrome, mobile-safari
npm run test:visual           # visual regression
npm run test:a11y             # axe scans
npm run test:keyboard         # keyboard navigation (chromium)
npm run test:responsive       # every page on phones and chromium
npm run test:reflow           # 320px reflow (chromium)
npm run typecheck
npx playwright show-report
```

## CI

[.github/workflows/e2e.yml](.github/workflows/e2e.yml) runs on GitHub Actions: nightly at 02:00 UTC, on every push to `main`, and manually (Actions tab, "Run workflow"). It typechecks, then runs one job per project (`chromium`, `firefox`, `webkit`, `mobile-chrome`, `mobile-safari`) in the official Playwright container, whose version always matches the installed Playwright, including the `@visual` tests against the Linux baselines in `snapshots/linux/`. If a screenshot differs, a run summary and a commit comment say how to retake the baselines (Run workflow with `update_snapshots`). **After upgrading Playwright, retake the Linux baselines in the same change.** The HTML report and failure traces are attached to each run as artifacts for 14 days.

Configuration comes from repository settings, not a `.env` file. Set these under Settings > Secrets and variables > Actions:

| Kind | Name |
|---|---|
| Variable | `BASE_URL`, `STANDARD_USER`, `LOCKED_OUT_USER`, `CHECKOUT_FIRST_NAME`, `CHECKOUT_LAST_NAME`, `CHECKOUT_POSTAL_CODE` |
| Secret | `USER_PASSWORD` |

A failed scheduled run emails the person who last changed the workflow.
