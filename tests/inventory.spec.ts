import { products } from '../src/data/products';
import { expect, test } from '../src/fixtures';

test.describe('Inventory & cart', () => {
  test('sorting by price low to high orders products ascending', async ({
    loggedInInventoryPage: inventory,
  }) => {
    await inventory.sortBy('lohi');

    const prices = await inventory.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('adding and removing items updates the cart badge', async ({
    loggedInInventoryPage: inventory,
  }) => {
    await expect(inventory.cartBadge).toBeHidden();

    await inventory.addToCart(products.backpack);
    await inventory.addToCart(products.bikeLight);
    await expect(inventory.cartBadge).toHaveText('2');

    await inventory.removeFromCart(products.bikeLight);
    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.removeFromCart(products.backpack);
    await expect(inventory.cartBadge).toBeHidden();
  });
});
