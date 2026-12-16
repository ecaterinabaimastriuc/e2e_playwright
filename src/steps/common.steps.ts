import { createBdd } from 'playwright-bdd';
import { env } from '../config/env';
import { getUsername } from '../data/users';
import { expect, test } from '../fixtures';

const { Given, When, Then } = createBdd(test);

const pageUrls: Record<string, string | RegExp> = {
  login: '/',
  inventory: /inventory\.html/,
  cart: /cart\.html/,
  'checkout step one': /checkout-step-one\.html/,
  'checkout overview': /checkout-step-two\.html/,
  'checkout complete': /checkout-complete\.html/,
};

Given('the user is on the login page', async ({ loginPage }) => {
  await loginPage.goto();
});

Given('the {string} is logged in', async ({ loginPage, inventoryPage }, role: string) => {
  await loginPage.goto();
  await loginPage.login(getUsername(role), env.password);
  await expect(inventoryPage.title).toHaveText('Products');
});

When('the user opens {string} directly', async ({ page }, path: string) => {
  await page.goto(path);
});

Then('the {string} page should be open', async ({ page }, name: string) => {
  const url = pageUrls[name];
  if (!url) {
    throw new Error(`Unknown page "${name}". Known pages: ${Object.keys(pageUrls).join(', ')}`);
  }
  await expect(page).toHaveURL(url);
});

Then('the {string} page should not be open', async ({ page }, name: string) => {
  await expect(page).not.toHaveURL(pageUrls[name]);
});

Then('the error {string} should be shown', async ({ loginPage }, message: string) => {
  await expect(loginPage.error).toHaveText(message);
});
