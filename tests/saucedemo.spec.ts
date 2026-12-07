import { test, expect, Page } from '@playwright/test';

const PASSWORD = 'secret_sauce';

async function login(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

test.describe('Login - positive', () => {
  test('1. standard_user logs in and sees the product list', async ({ page }) => {
    await login(page, 'standard_user', PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });
});

test.describe('Login - negative', () => {
  test('2. locked_out_user is blocked with an error', async ({ page }) => {
    await login(page, 'locked_out_user', PASSWORD);

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('3. invalid password shows credentials mismatch error', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_password');

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  test('4. empty username and password show required-field errors', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('error')).toHaveText('Epic sadface: Username is required');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('error')).toHaveText('Epic sadface: Password is required');
  });

  test('5. inventory page cannot be accessed without logging in', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByTestId('error')).toHaveText(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );
  });
});

test.describe('Inventory & cart', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'standard_user', PASSWORD);
  });

  test('6. sorting by price low to high orders products ascending', async ({ page }) => {
    await page.getByTestId('product-sort-container').selectOption('lohi');

    const prices = (await page.getByTestId('inventory-item-price').allTextContents()).map((p) =>
      parseFloat(p.replace('$', '')),
    );
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('7. adding and removing items updates the cart badge', async ({ page }) => {
    const badge = page.getByTestId('shopping-cart-badge');
    await expect(badge).toBeHidden();

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await expect(badge).toHaveText('2');

    await page.getByTestId('remove-sauce-labs-bike-light').click();
    await expect(badge).toHaveText('1');

    await page.getByTestId('remove-sauce-labs-backpack').click();
    await expect(badge).toBeHidden();
  });

  test('8. checkout without customer info shows validation errors', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();

    await page.getByTestId('continue').click();
    await expect(page.getByTestId('error')).toHaveText('Error: First Name is required');

    await page.getByTestId('firstName').fill('John');
    await page.getByTestId('continue').click();
    await expect(page.getByTestId('error')).toHaveText('Error: Last Name is required');

    await page.getByTestId('lastName').fill('Doe');
    await page.getByTestId('continue').click();
    await expect(page.getByTestId('error')).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});

test.describe('E2E', () => {
  test('9. full purchase flow: login → add items → checkout → order complete', async ({ page }) => {
    await login(page, 'standard_user', PASSWORD);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click(); // $29.99
    await page.getByTestId('add-to-cart-sauce-labs-bolt-t-shirt').click(); // $15.99
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item-name')).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bolt T-Shirt',
    ]);

    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill('John');
    await page.getByTestId('lastName').fill('Doe');
    await page.getByTestId('postalCode').fill('12345');
    await page.getByTestId('continue').click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $45.98');

    const tax = parseFloat((await page.getByTestId('tax-label').innerText()).replace(/[^\d.]/g, ''));
    const total = parseFloat((await page.getByTestId('total-label').innerText()).replace(/[^\d.]/g, ''));
    expect(total).toBeCloseTo(45.98 + tax, 2);

    await page.getByTestId('finish').click();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');

    await page.getByTestId('back-to-products').click();
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });

  test('10. logout ends the session and protects pages', async ({ page }) => {
    await login(page, 'standard_user', PASSWORD);

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId('logout-sidebar-link').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByTestId('login-button')).toBeVisible();

    await page.goto('/cart.html');
    await expect(page.getByTestId('error')).toContainText("You can only access '/cart.html'");
  });
});
