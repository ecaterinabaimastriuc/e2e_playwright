import { createBdd } from 'playwright-bdd';
import { env } from '../config/env';
import { getUsername } from '../data/users';
import { expect, test } from '../fixtures';

const { When, Then } = createBdd(test);

When('I log in as the {string} user', async ({ loginPage }, role: string) => {
  await loginPage.login(getUsername(role), env.password);
});

When(
  'I log in as the {string} user with password {string}',
  async ({ loginPage }, role: string, password: string) => {
    await loginPage.login(getUsername(role), password);
  },
);

When('I submit the login form without entering credentials', async ({ loginPage }) => {
  await loginPage.submit();
});

When('I submit the login form with only the {string} username', async ({ loginPage }, role: string) => {
  await loginPage.usernameInput.fill(getUsername(role));
  await loginPage.submit();
});

Then('the products should be listed', async ({ inventoryPage }) => {
  await expect(inventoryPage.items.first()).toBeVisible();
});

Then('the login form should be visible', async ({ loginPage }) => {
  await expect(loginPage.loginButton).toBeVisible();
});
