# Copilot instructions

See [AGENTS.md](../AGENTS.md) for layout and conventions.

- Use TypeScript and Windows-style paths/PowerShell commands.
- Work inside the relevant project subfolder; don't touch generated folders (`node_modules`, `playwright-report`, `test-results`).
- For Playwright tests: use `getByTestId` (attribute `data-test`) or role locators, web-first assertions, no fixed sleeps, independent tests.
- Verify by running the tests before declaring work complete.
