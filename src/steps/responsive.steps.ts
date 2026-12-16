import { Locator } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { expect, test } from '../fixtures';
import { addItems, logIn, onOrderOverview, readyToCheckOut } from '../journeys';

const { Given, Then } = createBdd(test);

const screens: Record<string, [number, number]> = {
  'small phone': [320, 568],
  'phone in landscape': [844, 390],
  tablet: [768, 1024],
};

const minTargetSize = 24;

Given('the user uses a {string} screen', async ({ layout }, name: string) => {
  const size = screens[name];
  if (!size) {
    throw new Error(`Unknown screen "${name}". Known screens: ${Object.keys(screens).join(', ')}`);
  }
  await layout.resize(...size);
});

Given(
  'the user is viewing the {string} screen',
  async ({ loginPage, inventoryPage, cartPage, checkoutPage, addedItems, currentScreen }, name: string) => {
    const journey = { loginPage, inventoryPage, cartPage, checkoutPage, addedItems };
    const journeys: Record<string, () => Promise<void>> = {
      login: () => loginPage.goto(),
      'login error': async () => {
        await loginPage.goto();
        await loginPage.submit();
      },
      inventory: () => logIn(journey),
      'product details': async () => {
        await logIn(journey);
        await inventoryPage.openFirstProduct();
      },
      cart: async () => {
        await logIn(journey);
        await addItems(journey, 1);
        await inventoryPage.openCart();
      },
      'checkout information': () => readyToCheckOut(journey, 1),
      'checkout error': async () => {
        await readyToCheckOut(journey, 1);
        await checkoutPage.continue();
      },
      'checkout overview': () => onOrderOverview(journey, 1),
      'checkout complete': async () => {
        await onOrderOverview(journey, 1);
        await checkoutPage.finish();
      },
    };
    const open = journeys[name];
    if (!open) {
      throw new Error(`Unknown screen "${name}". Known screens: ${Object.keys(journeys).join(', ')}`);
    }
    await open();
    currentScreen.name = name;
  },
);

Then(
  'the screen should be usable',
  async ({ layout, loginPage, inventoryPage, productPage, cartPage, checkoutPage, currentScreen }) => {
    const mainAction: Record<string, Locator> = {
      login: loginPage.loginButton,
      'login error': loginPage.loginButton,
      inventory: inventoryPage.addToCartButton(0),
      'product details': productPage.addToCartButton,
      cart: cartPage.checkoutButton,
      'checkout information': checkoutPage.continueButton,
      'checkout error': checkoutPage.continueButton,
      'checkout overview': checkoutPage.finishButton,
      'checkout complete': checkoutPage.backToProductsButton,
    };
    const action = mainAction[currentScreen.name ?? ''];
    expect(action, 'Use "the user is viewing the ... screen" first').toBeDefined();

    expect(await layout.scrollsHorizontally(), 'Page scrolls horizontally').toBe(false);
    expect(await layout.controlsOutsideScreen(), 'Controls outside the screen').toEqual([]);
    // Layout can still shift while images load, so scroll and check together until they agree.
    await expect(async () => {
      await action.scrollIntoViewIfNeeded();
      await expect(action).toBeVisible({ timeout: 1000 });
      await expect(action).toBeInViewport({ timeout: 1000 });
    }).toPass();
  },
);

Then('every button and field should meet the minimum tap target size', async ({ layout }) => {
  expect(await layout.controlsFailingTargetSize(minTargetSize), 'Controls with too small a tap target').toEqual([]);
});
