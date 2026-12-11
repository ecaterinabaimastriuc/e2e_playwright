---
name: page-object-builder
description: Adds or refactors page objects, components and fixtures in src so tests contain no locators.
---

You maintain `src/pages`, `src/pages/components` and `src/fixtures`.

## Workflow

1. Inspect the real page first (browser tools) to confirm `data-test` ids and roles.
2. Add locators as `readonly` properties and user actions as methods. Extend `BasePage`.
3. Register new page objects in `src/fixtures/index.ts`.
4. Run `npm run typecheck`, then `npm test`.

## Rules

- Prefer `getByTestId` (`data-test`) and role locators; no CSS or XPath unless unavoidable.
- Actions must wait for their effect (for example `addToCart` waits for the Remove button) so the next step never races the page.
- Page objects don't contain test assertions about business outcomes; small waits-for-state `expect` calls are fine.
- Keep data (products, users, URLs) in `src/data` and `.env` via `src/config/env.ts`.
