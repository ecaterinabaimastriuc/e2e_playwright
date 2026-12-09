import { createBdd } from 'playwright-bdd';
import { findProduct } from '../data/products';
import { expect, test } from '../fixtures';

const { Given, When, Then } = createBdd(test);

When('I sort the products by {string}', async ({ inventoryPage }, label: string) => {
  await inventoryPage.sortBy(label);
});

Then('the products should be ordered by price ascending', async ({ inventoryPage }) => {
  const prices = await inventoryPage.getPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Given('I have {string} in my cart', async ({ inventoryPage }, name: string) => {
  await inventoryPage.addToCart(findProduct(name));
});

When('I add {string} to the cart', async ({ inventoryPage }, name: string) => {
  await inventoryPage.addToCart(findProduct(name));
});

When('I remove {string} from the cart', async ({ inventoryPage }, name: string) => {
  await inventoryPage.removeFromCart(findProduct(name));
});

Then('the cart badge should show {int}', async ({ inventoryPage }, count: number) => {
  await expect(inventoryPage.cartBadge).toHaveText(String(count));
});

Then('the cart should be empty', async ({ inventoryPage }) => {
  await expect(inventoryPage.cartBadge).toBeHidden();
});

When('I open the cart', async ({ inventoryPage }) => {
  await inventoryPage.openCart();
});

When('I log out', async ({ inventoryPage }) => {
  await inventoryPage.menu.logout();
});
