import { createBdd } from 'playwright-bdd';
import { env } from '../config/env';
import { getUsername } from '../data/users';
import { expect, test } from '../fixtures';

const { When, Then } = createBdd(test);

When('the {string} logs in', async ({ loginPage }, role: string) => {
  await loginPage.login(getUsername(role), env.password);
});

When(
  'the {string} logs in with password {string}',
  async ({ loginPage }, role: string, password: string) => {
    await loginPage.login(getUsername(role), password);
  },
);

When('the user submits the login form without entering credentials', async ({ loginPage }) => {
  await loginPage.submit();
});

When('the user submits the login form with only the username of the {string}', async ({ loginPage }, role: string) => {
  await loginPage.usernameInput.fill(getUsername(role));
  await loginPage.submit();
});

Then('the products should be listed', async ({ inventoryPage }) => {
  await expect(inventoryPage.items.first()).toBeVisible();
});

Then('the login form should be visible', async ({ loginPage }) => {
  await expect(loginPage.loginButton).toBeVisible();
});
