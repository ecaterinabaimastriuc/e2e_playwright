import { createBdd } from 'playwright-bdd';
import { env } from '../config/env';
import { getUsername } from '../data/users';
import { expect, test } from '../fixtures';

const { Given, When, Then } = createBdd(test);

Given('I am ready to check out with {int} item(s)', async (
  { loginPage, inventoryPage, cartPage, addedItems },
  count: number,
) => {
  await loginPage.goto();
  await loginPage.login(getUsername('standard'), env.password);
  await expect(inventoryPage.title).toHaveText('Products');
  addedItems.push(...(await inventoryPage.addToCart(addedItems.length, count)));
  await inventoryPage.openCart();
  await cartPage.checkout();
});

Given('I am on the order overview with {int} item(s)', async (
  { loginPage, inventoryPage, cartPage, checkoutPage, addedItems },
  count: number,
) => {
  await loginPage.goto();
  await loginPage.login(getUsername('standard'), env.password);
  await expect(inventoryPage.title).toHaveText('Products');
  addedItems.push(...(await inventoryPage.addToCart(addedItems.length, count)));
  await inventoryPage.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomerInfo(env.checkout);
  await checkoutPage.continue();
});

Then('the cart should list the items I added', async ({ cartPage, addedItems }) => {
  await expect(cartPage.itemNames).toHaveText(addedItems.map((item) => item.name));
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

When('I finish the order', async ({ checkoutPage }) => {
  await checkoutPage.finish();
});

Then('I should see the order confirmation {string}', async ({ checkoutPage }, message: string) => {
  await expect(checkoutPage.completeHeader).toHaveText(message);
});

When('I go back to the products', async ({ checkoutPage }) => {
  await checkoutPage.backToProductsButton.click();
});
