import { test as base } from 'playwright-bdd';
import { CartItem } from '../data/cart';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { KeyboardComponent } from '../pages/components/KeyboardComponent';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

interface Fixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  keyboard: KeyboardComponent;
  /** Products added to the cart in this scenario, in the order they were added. */
  addedItems: CartItem[];
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  keyboard: async ({ page }, use) => use(new KeyboardComponent(page)),
  addedItems: async ({}, use) => use([]),
});

export { expect } from '@playwright/test';
