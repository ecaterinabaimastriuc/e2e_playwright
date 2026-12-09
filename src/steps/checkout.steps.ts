import { createBdd, DataTable } from 'playwright-bdd';
import { env } from '../config/env';
import { expect, test } from '../fixtures';

const { When, Then } = createBdd(test);

Then('the cart should list:', async ({ cartPage }, table: DataTable) => {
  await expect(cartPage.itemNames).toHaveText(table.raw().map(([name]) => name));
});

When('I proceed to checkout', async ({ cartPage }) => {
  await cartPage.checkout();
});

When(
  'I continue with first name {string}, last name {string} and postal code {string}',
  async ({ checkoutPage }, firstName: string, lastName: string, postalCode: string) => {
    await checkoutPage.fillCustomerInfo({ firstName, lastName, postalCode });
    await checkoutPage.continue();
  },
);

When('I continue with my customer details', async ({ checkoutPage }) => {
  await checkoutPage.fillCustomerInfo(env.checkout);
  await checkoutPage.continue();
});

Then('the item total should be {string}', async ({ checkoutPage }, amount: string) => {
  await expect(checkoutPage.subtotalLabel).toHaveText(`Item total: ${amount}`);
});

Then('the order total should be the item total plus tax', async ({ checkoutPage }) => {
  const subtotal = await checkoutPage.getAmount(checkoutPage.subtotalLabel);
  const tax = await checkoutPage.getAmount(checkoutPage.taxLabel);
  const total = await checkoutPage.getAmount(checkoutPage.totalLabel);
  expect(total).toBeCloseTo(subtotal + tax, 2);
});

When('I finish the order', async ({ checkoutPage }) => {
  await checkoutPage.finish();
});

Then('I should see the order confirmation {string}', async ({ checkoutPage }, message: string) => {
  await expect(checkoutPage.completeHeader).toHaveText(message);
});

When('I go back to the products', async ({ checkoutPage }) => {
  await checkoutPage.backToProductsButton.click();
});
