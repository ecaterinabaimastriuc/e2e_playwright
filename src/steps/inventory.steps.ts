import { createBdd } from 'playwright-bdd';
import { expect, test } from '../fixtures';

const { Given, When, Then } = createBdd(test);

When('I sort the products by {string}', async ({ inventoryPage }, label: string) => {
  await inventoryPage.sortBy(label);
});

Then('the products should be ordered by price ascending', async ({ inventoryPage }) => {
  const prices = await inventoryPage.getPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Given('I have {int} item(s) in my cart', async ({ inventoryPage, addedItems }, count: number) => {
  addedItems.push(...(await inventoryPage.addToCart(addedItems.length, count)));
});

When('I add {int} item(s) to the cart', async ({ inventoryPage, addedItems }, count: number) => {
  addedItems.push(...(await inventoryPage.addToCart(addedItems.length, count)));
});

When('I remove {int} item(s) from the cart', async ({ inventoryPage, addedItems }, count: number) => {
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

When('I open the cart', async ({ inventoryPage }) => {
  await inventoryPage.openCart();
});

When('I open the menu', async ({ inventoryPage }) => {
  await inventoryPage.menu.open();
});

When('I log out', async ({ inventoryPage }) => {
  await inventoryPage.menu.logout();
});