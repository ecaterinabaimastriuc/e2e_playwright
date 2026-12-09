import { env } from '../src/config/env';
import { messages } from '../src/data/messages';
import { expect, test } from '../src/fixtures';

test.describe('Login - positive', () => {
  test('standard_user logs in and sees the product list', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(env.standardUser, env.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });
});

test.describe('Login - negative', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('locked_out_user is blocked with an error', async ({ page, loginPage }) => {
    await loginPage.login(env.lockedOutUser, env.password);

    await expect(loginPage.error).toHaveText(messages.lockedOut);
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('invalid password shows credentials mismatch error', async ({ loginPage }) => {
    await loginPage.login(env.standardUser, 'wrong_password');

    await expect(loginPage.error).toHaveText(messages.invalidCredentials);
  });

  test('empty username and password show required-field errors', async ({ loginPage }) => {
    await loginPage.submit();
    await expect(loginPage.error).toHaveText(messages.usernameRequired);

    await loginPage.usernameInput.fill(env.standardUser);
    await loginPage.submit();
    await expect(loginPage.error).toHaveText(messages.passwordRequired);
  });

  test('inventory page cannot be accessed without logging in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL('/');
    await expect(loginPage.error).toHaveText(messages.loginRequired('inventory.html'));
  });
});
