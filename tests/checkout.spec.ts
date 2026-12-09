import { env } from '../src/config/env';
import { messages } from '../src/data/messages';
import { products } from '../src/data/products';
import { expect, test } from '../src/fixtures';

test.describe('Checkout - negative', () => {
  test('checkout without customer info shows validation errors', async ({
    page,
    loggedInInventoryPage: inventory,
    cartPage,
    checkoutPage,
  }) => {
    await inventory.addToCart(products.backpack);
    await inventory.openCart();
    await cartPage.checkout();

    await checkoutPage.continue();
    await expect(checkoutPage.error).toHaveText(messages.firstNameRequired);

    await checkoutPage.firstNameInput.fill(env.checkout.firstName);
    await checkoutPage.continue();
    await expect(checkoutPage.error).toHaveText(messages.lastNameRequired);

    await checkoutPage.lastNameInput.fill(env.checkout.lastName);
    await checkoutPage.continue();
    await expect(checkoutPage.error).toHaveText(messages.postalCodeRequired);
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});

test.describe('E2E', () => {
  test('full purchase flow: login → add items → checkout → order complete', async ({
    page,
    loggedInInventoryPage: inventory,
    cartPage,
    checkoutPage,
  }) => {
    const expectedItems = [products.backpack, products.boltTShirt];
    const subtotal = expectedItems.reduce((sum, item) => sum + item.price, 0);

    for (const item of expectedItems) {
      await inventory.addToCart(item);
    }
    await expect(inventory.cartBadge).toHaveText(String(expectedItems.length));

    await inventory.openCart();
    await expect(cartPage.itemNames).toHaveText(expectedItems.map((item) => item.name));

    await cartPage.checkout();
    await checkoutPage.fillCustomerInfo(env.checkout);
    await checkoutPage.continue();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.subtotalLabel).toHaveText(`Item total: $${subtotal.toFixed(2)}`);

    const tax = await checkoutPage.getAmount(checkoutPage.taxLabel);
    const total = await checkoutPage.getAmount(checkoutPage.totalLabel);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText(messages.orderComplete);

    await checkoutPage.backToProductsButton.click();
    await expect(inventory.cartBadge).toBeHidden();
  });
});
