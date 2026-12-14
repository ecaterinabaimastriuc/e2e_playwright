import { Locator } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { env } from '../config/env';
import { getUsername } from '../data/users';
import { expect, test } from '../fixtures';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

const { Given, When, Then } = createBdd(test);

interface Pages {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
}

function target(name: string, pages: Pages): Locator {
  const targets: Record<string, Locator> = {
    username: pages.loginPage.usernameInput,
    password: pages.loginPage.passwordInput,
    'login button': pages.loginPage.loginButton,
    'menu button': pages.inventoryPage.menu.openButton,
    'sort dropdown': pages.inventoryPage.sortSelect,
    'add to cart: first product': pages.inventoryPage.addToCartButton(0),
    'cart link': pages.inventoryPage.cartLink,
    'checkout button': pages.cartPage.checkoutButton,
    'first name': pages.checkoutPage.firstNameInput,
    'finish button': pages.checkoutPage.finishButton,
    'continue button': pages.checkoutPage.continueButton,
  };
  const locator = targets[name];
  if (!locator) {
    throw new Error(`Unknown element "${name}". Known elements: ${Object.keys(targets).join(', ')}`);
  }
  return locator;
}

When('I press {string}', async ({ keyboard }, key: string) => {
  await keyboard.press(key);
});

When('I type {string}', async ({ keyboard }, text: string) => {
  await keyboard.type(text);
});

When('I type the {string} username', async ({ keyboard }, role: string) => {
  await keyboard.type(getUsername(role));
});

When('I type the password', async ({ keyboard }) => {
  await keyboard.type(env.password);
});

When(
  'I tab to the {string}',
  async ({ keyboard, loginPage, inventoryPage, cartPage, checkoutPage }, name: string) => {
    await keyboard.tabTo(target(name, { loginPage, inventoryPage, cartPage, checkoutPage }));
  },
);

When('I fill the checkout form using the keyboard', async ({ keyboard, checkoutPage }) => {
  await keyboard.tabTo(checkoutPage.firstNameInput);
  await keyboard.type(env.checkout.firstName);
  await keyboard.press('Tab');
  await keyboard.type(env.checkout.lastName);
  await keyboard.press('Tab');
  await keyboard.type(env.checkout.postalCode);
});

When(
  'I tab to the add to cart button of the first product',
  async ({ keyboard, inventoryPage }) => {
    await keyboard.tabTo(inventoryPage.addToCartButton(0));
  },
);

Then(
  'the {string} should be focused',
  async ({ loginPage, inventoryPage, cartPage, checkoutPage }, name: string) => {
    await expect(target(name, { loginPage, inventoryPage, cartPage, checkoutPage })).toBeFocused();
  },
);

Then(
  'the next tab stops should be the sort dropdown, then the add to cart buttons of the first {int} products',
  async ({ keyboard, inventoryPage }, count: number) => {
    // Product links sit between the listed stops, so allow a few Tab presses per step.
    await keyboard.tabTo(inventoryPage.sortSelect, 3);
    for (let index = 0; index < count; index++) {
      await keyboard.tabTo(inventoryPage.addToCartButton(index), 3);
    }
  },
);

Given('I have opened the menu using the keyboard', async ({ keyboard, inventoryPage }) => {
  await keyboard.tabTo(inventoryPage.menu.openButton);
  await keyboard.press('Enter');
  await expect(inventoryPage.menu.firstItem).toBeFocused();
});

Then('the menu should be open', async ({ inventoryPage }) => {
  await expect(inventoryPage.menu.logoutLink).toBeVisible();
});

Then('the menu should be closed', async ({ inventoryPage }) => {
  await expect(inventoryPage.menu.logoutLink).toBeHidden();
});

Then('the first menu item should be focused', async ({ inventoryPage }) => {
  await expect(inventoryPage.menu.firstItem).toBeFocused();
});

Then(
  'the {string} should show a visible focus indicator',
  async ({ keyboard, loginPage, inventoryPage, cartPage, checkoutPage }, name: string) => {
    const element = target(name, { loginPage, inventoryPage, cartPage, checkoutPage });
    expect(await keyboard.hasVisibleFocusIndicator(element)).toBe(true);
  },
);
