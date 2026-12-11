# e2e_playwright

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

Test types: functional (`@positive`, `@negative`, `@e2e`, `@smoke`), visual (`@visual`), mobile (`@mobile`), accessibility (`@a11y` axe scans), keyboard (`@keyboard`) and reflow (`@reflow`).

Projects: `chromium`, `firefox`, `webkit`, `mobile-chrome` (Pixel 7), `mobile-safari` (iPhone 14).

### Setup

```powershell
npm install
npx playwright install
Copy-Item .env.example .env   # then fill in the values
npm run test:update-snapshots # visual baselines are local (git-ignored)
```

### Run

```powershell
npm test                      # everything
npm run test:desktop          # chromium, firefox, webkit
npm run test:mobile           # mobile-chrome, mobile-safari
npm run test:visual           # visual regression
npm run test:a11y             # axe scans
npm run test:keyboard         # keyboard navigation (chromium)
npm run test:reflow           # 320px reflow (chromium)
npm run typecheck
npx playwright show-report
```
