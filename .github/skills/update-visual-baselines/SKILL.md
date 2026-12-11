---
name: update-visual-baselines
description: Create or refresh visual regression baselines in snapshots/. Use when visual tests fail on a fresh clone or after an intended UI change.
---

# Update visual baselines

Baselines live in `snapshots/<platform>/<project>/` and are git-ignored for now, so a fresh clone has none and the first run fails.

1. Understand the failure first. If the page really changed by mistake, fix the app or test; do not just regenerate.
2. Refresh all baselines:
   ```powershell
   npm run test:update-snapshots
   ```
   If `node` is not on PATH, first run `$env:Path="$env:LOCALAPPDATA\Programs\nodejs;$env:Path"`.
   For one project, delete its folder under `snapshots/win32/` and run `npx playwright test --project=<name> --grep '@visual' --update-snapshots`.
3. Run `npm run test:visual` without the update flag to confirm they pass.
4. Check stability: `npx playwright test --grep '@visual' --repeat-each=10`.
5. Look at a few images to be sure they show the right page (for example a cart that contains the product).

Notes: images are OS-specific (win32), so Linux CI needs its own baselines. Don't commit baselines while `snapshots/` is git-ignored. On `mobile-safari` only the viewport is captured, because full-page height is unstable on emulated iPhone.
