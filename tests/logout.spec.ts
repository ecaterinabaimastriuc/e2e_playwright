import { messages } from '../src/data/messages';
import { expect, test } from '../src/fixtures';

test.describe('E2E', () => {
  test('logout ends the session and protects pages', async ({
    page,
    loggedInInventoryPage: inventory,
    loginPage,
  }) => {
    await inventory.menu.logout();
    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();

    await page.goto('/cart.html');
    await expect(loginPage.error).toHaveText(messages.loginRequired('cart.html'));
  });
});
