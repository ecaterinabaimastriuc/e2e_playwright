---
name: update-visual-baselines
description: Create or refresh visual regression baselines in snapshots/. Use when visual tests fail on a fresh clone or after an intended UI change.
---

# Update visual baselines

Baselines live in `snapshots/<platform>/<project>/`. Windows ones (`snapshots/win32/`) are git-ignored and local, so a fresh clone has none and the first local run fails. Linux ones (`snapshots/linux/`) are committed and used by CI.

1. Understand the failure first. If the page really changed by mistake, fix the app or test; do not just regenerate.
2. Windows (local): refresh all baselines:
   ```powershell
   npm run test:update-snapshots
   ```
   If `node` is not on PATH, first run `$env:Path="$env:LOCALAPPDATA\Programs\nodejs;$env:Path"`.
   For one project, delete its folder under `snapshots/win32/` and run `npx playwright test --project=<name> --grep '@visual' --update-snapshots`.
3. Linux (CI): run `gh workflow run e2e.yml --ref <branch> -f update_snapshots=true`, wait for it, then `gh run download <id> -D <temp>`. Move the content of each `linux-baselines-<project>` folder into `snapshots/linux/<project>/`, look at the images, and commit them. Do this on every Playwright upgrade too.
4. Run `npm run test:visual` without the update flag to confirm they pass.
5. Check stability: `npx playwright test --grep '@visual' --repeat-each=10`.
6. Look at a few images to be sure they show the right page (for example a cart that contains the product).

Notes: images are OS-specific, so Windows and Linux each have their own. Never commit `snapshots/win32/`. On `mobile-safari` only the viewport is captured, because full-page height is unstable on emulated iPhone.
