import { test as base } from 'playwright-bdd';
import { CartItem } from '../data/cart';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { KeyboardComponent } from '../pages/components/KeyboardComponent';
import { ViewportComponent } from '../pages/components/ViewportComponent';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';

interface Fixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productPage: ProductPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  keyboard: KeyboardComponent;
  layout: ViewportComponent;
  /** Products added to the cart in this scenario, in the order they were added. */
  addedItems: CartItem[];
  /** Name of the screen the scenario is currently viewing, set by the responsive steps. */
  currentScreen: { name?: string };
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  productPage: async ({ page }, use) => use(new ProductPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  keyboard: async ({ page }, use) => use(new KeyboardComponent(page)),
  layout: async ({ page }, use) => use(new ViewportComponent(page)),
  addedItems: async ({}, use) => use([]),
  currentScreen: async ({}, use) => use({}),
});

export { expect } from '@playwright/test';
