import { createBdd } from 'playwright-bdd';
import { expect, test } from '../fixtures';

const { Given, Then } = createBdd(test);

Given('I use a viewport of {int} by {int} pixels', async ({ page }, width: number, height: number) => {
  await page.setViewportSize({ width, height });
});

Then(
  'the {string} page should match its visual baseline',
  async ({ page, browserName, isMobile }, name: string) => {
    await page.waitForLoadState('load');
    await expect
      .poll(() => page.evaluate(() => [...document.images].every((img) => img.complete)))
      .toBe(true);
    // Full-page height is unstable on emulated iPhone (WebKit), so capture only the viewport there.
    const fullPage = !(isMobile && browserName === 'webkit');
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage });
  },
);

Then('the viewport should be narrower than {int} pixels', async ({ page }, width: number) => {
  expect(page.viewportSize()?.width).toBeLessThan(width);
});

Then('the page should not scroll horizontally', async ({ page }) => {
  const overflows = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflows).toBe(false);
});
