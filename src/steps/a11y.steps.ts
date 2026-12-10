import { createBdd } from 'playwright-bdd';
import { scanPage } from '../a11y/axe';
import { expect, test } from '../fixtures';

const { Then } = createBdd(test);

Then(
  'the {string} page should have no accessibility violations',
  async ({ page }, pageName: string) => {
    await page.waitForLoadState('load');
    const violations = await scanPage(page, pageName, test.info());
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
  },
);
