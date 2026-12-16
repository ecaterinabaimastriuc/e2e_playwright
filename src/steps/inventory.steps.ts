import { createBdd } from 'playwright-bdd';
import { expect, test } from '../fixtures';

const { Given, When, Then } = createBdd(test);

When('the user sorts the products by {string}', async ({ inventoryPage }, label: string) => {
  await inventoryPage.sortBy(label);
});

Then('the products should be ordered by price ascending', async ({ inventoryPage }) => {
  const prices = await inventoryPage.getPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Given('the user has {int} item(s) in the cart', async ({ inventoryPage, addedItems }, count: number) => {
  addedItems.push(...(await inventoryPage.addToCart(addedItems.length, count)));
});

When('the user adds {int} item(s) to the cart', async ({ inventoryPage, addedItems }, count: number) => {
  addedItems.push(...(await inventoryPage.addToCart(addedItems.length, count)));
});

When('the user removes {int} item(s) from the cart', async ({ inventoryPage, addedItems }, count: number) => {
  expect(addedItems.length, 'Items available to remove').toBeGreaterThanOrEqual(count);
  for (const item of addedItems.splice(-count)) {
    await inventoryPage.removeFromCart(item);
  }
});

Then('the cart badge should show {int}', async ({ inventoryPage }, count: number) => {
  await expect(inventoryPage.cartBadge).toHaveText(String(count));
});

Then('the cart should be empty', async ({ inventoryPage }) => {
  await expect(inventoryPage.cartBadge).toBeHidden();
});

When('the user opens the cart', async ({ inventoryPage }) => {
  await inventoryPage.openCart();
});

When('the user opens the menu', async ({ inventoryPage }) => {
  await inventoryPage.menu.open();
});

When('the user logs out', async ({ inventoryPage }) => {
  await inventoryPage.menu.logout();
});