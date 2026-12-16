---
name: add-feature-scenario
description: Checklist for adding a new BDD scenario end to end, from feature file to docs.
---

# Add a feature scenario

1. **Explore** the real page flow with the browser tools to confirm `data-test` ids, texts and URLs.
2. **Feature**: add the scenario to the right `features/*.feature`. Write it declaratively (under 10 steps, one behaviour per title, one When–Then pair in Given → When → Then order, composite steps for repeated setup). Never name products or hard-code prices; use "1 item" / "2 items". Write steps in the third person ("the user adds 1 item to the cart", never "I add…"); name a role as one quoted phrase: `the "standard user" is logged in`. Use roles for users, `Scenario Outline` for data-driven cases, and tags `@positive`/`@negative` (plus `@e2e`, `@smoke`, `@a11y`, `@mobile`, `@visual` where relevant).
3. **Steps**: reuse existing steps first (check `src/steps/`). Add new ones with `createBdd(test)`; steps only call page objects.
4. **Page object**: add missing locators and actions in `src/pages` (extend `BasePage`); actions must wait for their effect. Register new classes in `src/fixtures/index.ts`.
5. **Data and config**: expected texts live in the feature file; users, URLs and inputs come from `.env` via `src/config/env.ts` and `src/data`. Add new variables to `.env.example` too.
6. **Project scope**: if the scenario shouldn't run everywhere, update `grepInvert` in `playwright.config.ts`.
7. **Verify**: `npm run typecheck`, `npm test`, then `--repeat-each=10` on the new scenario.
8. **Docs**: update `AGENTS.md` and `README.md` if conventions or commands changed.
