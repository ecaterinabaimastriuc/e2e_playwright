import { expect } from '@playwright/test';
import { env } from './config/env';
import { getUsername } from './data/users';
import { CartItem } from './data/cart';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { InventoryPage } from './pages/InventoryPage';
import { LoginPage } from './pages/LoginPage';

export interface Journey {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  addedItems: CartItem[];
}

export async function logIn({ loginPage, inventoryPage }: Journey, role = 'standard'): Promise<void> {
  await loginPage.goto();
  await loginPage.login(getUsername(role), env.password);
  await expect(inventoryPage.title).toHaveText('Products');
}

export async function addItems(journey: Journey, count: number): Promise<void> {
  const { inventoryPage, addedItems } = journey;
  addedItems.push(...(await inventoryPage.addToCart(addedItems.length, count)));
}

export async function openCart(journey: Journey, count: number): Promise<void> {
  await logIn(journey);
  await addItems(journey, count);
  await journey.inventoryPage.openCart();
}

export async function readyToCheckOut(journey: Journey, count: number): Promise<void> {
  await openCart(journey, count);
  await journey.cartPage.checkout();
}

export async function onOrderOverview(journey: Journey, count: number): Promise<void> {
  await readyToCheckOut(journey, count);
  await journey.checkoutPage.fillCustomerInfo(env.checkout);
  await journey.checkoutPage.continue();
}
