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

Then('I should see {int} products', async ({ inventoryPage }, count: number) => {
  await expect(inventoryPage.items).toHaveCount(count);
});

Then('I should see the login form', async ({ loginPage }) => {
  await expect(loginPage.loginButton).toBeVisible();
});
