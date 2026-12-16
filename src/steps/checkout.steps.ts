import { createBdd } from 'playwright-bdd';
import { env } from '../config/env';
import { expect, test } from '../fixtures';
import { onOrderOverview, readyToCheckOut } from '../journeys';

const { Given, When, Then } = createBdd(test);

Given('the user is ready to check out with {int} item(s)', async (
  { loginPage, inventoryPage, cartPage, checkoutPage, addedItems },
  count: number,
) => {
  await readyToCheckOut({ loginPage, inventoryPage, cartPage, checkoutPage, addedItems }, count);
});

Given('the user is on the order overview with {int} item(s)', async (
  { loginPage, inventoryPage, cartPage, checkoutPage, addedItems },
  count: number,
) => {
  await onOrderOverview({ loginPage, inventoryPage, cartPage, checkoutPage, addedItems }, count);
});

Then('the cart should list the items the user added', async ({ cartPage, addedItems }) => {
  await expect(cartPage.itemNames).toHaveText(addedItems.map((item) => item.name));
});

When('the user proceeds to checkout', async ({ cartPage }) => {
  await cartPage.checkout();
});

When(
  'the user continues with first name {string}, last name {string} and postal code {string}',
  async ({ checkoutPage }, firstName: string, lastName: string, postalCode: string) => {
    await checkoutPage.fillCustomerInfo({ firstName, lastName, postalCode });
    await checkoutPage.continue();
  },
);

When('the user continues with their customer details', async ({ checkoutPage }) => {
  await checkoutPage.fillCustomerInfo(env.checkout);
  await checkoutPage.continue();
});

Then('the item total should equal the sum of the item prices', async ({ checkoutPage, addedItems }) => {
  const subtotal = await checkoutPage.getAmount(checkoutPage.subtotalLabel);
  const expected = addedItems.reduce((sum, item) => sum + item.price, 0);
  expect(subtotal).toBeCloseTo(expected, 2);
});

Then('the order total should be the item total plus tax', async ({ checkoutPage }) => {
  const subtotal = await checkoutPage.getAmount(checkoutPage.subtotalLabel);
  const tax = await checkoutPage.getAmount(checkoutPage.taxLabel);
  const total = await checkoutPage.getAmount(checkoutPage.totalLabel);
  expect(total).toBeCloseTo(subtotal + tax, 2);
});

When('the user finishes the order', async ({ checkoutPage }) => {
  await checkoutPage.finish();
});

Then('the order confirmation should read {string}', async ({ checkoutPage }, message: string) => {
  await expect(checkoutPage.completeHeader).toHaveText(message);
});

When('the user goes back to the products', async ({ checkoutPage }) => {
  await checkoutPage.backToProductsButton.click();
});
