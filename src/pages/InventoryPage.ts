import { Locator, Page, expect } from '@playwright/test';
import { CartItem } from '../data/cart';
import { BasePage } from './BasePage';
import { MenuComponent } from './components/MenuComponent';

export class InventoryPage extends BasePage {
  readonly menu: MenuComponent;
  readonly title: Locator;
  readonly items: Locator;
  readonly prices: Locator;
  readonly sortSelect: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.menu = new MenuComponent(page);
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.prices = page.getByTestId('inventory-item-price');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  addToCartButton(index: number): Locator {
    return this.items.nth(index).locator('button[data-test^="add-to-cart"]');
  }

  private itemNamed(name: string): Locator {
    const exactName = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);
    return this.items.filter({ has: this.page.getByTestId('inventory-item-name').filter({ hasText: exactName }) });
  }

  /** Adds the products at the given positions (0-based) and returns what was added. */
  async addToCart(from: number, count: number): Promise<CartItem[]> {
    const available = await this.items.count();
    if (from + count > available) {
      throw new Error(`Requested ${from + count} items but the inventory has ${available}`);
    }
    const added: CartItem[] = [];
    for (let index = from; index < from + count; index++) {
      const item = this.items.nth(index);
      const name = await item.getByTestId('inventory-item-name').innerText();
      const price = parseFloat((await item.getByTestId('inventory-item-price').innerText()).replace('$', ''));
      expect(price, `Price of "${name}"`).toBeGreaterThan(0);
      await item.locator('button[data-test^="add-to-cart"]').click();
      await expect(item.locator('button[data-test^="remove"]')).toBeVisible();
      added.push({ name, price });
    }
    return added;
  }

  async removeFromCart(item: CartItem): Promise<void> {
    const product = this.itemNamed(item.name);
    await product.locator('button[data-test^="remove"]').click();
    await expect(product.locator('button[data-test^="add-to-cart"]')).toBeVisible();
  }

  async sortBy(label: string): Promise<void> {
    await this.sortSelect.selectOption({ label });
  }

  async getPrices(): Promise<number[]> {
    const texts = await this.prices.allTextContents();
    return texts.map((text) => parseFloat(text.replace('$', '')));
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async openFirstProduct(): Promise<void> {
    await this.items.first().getByTestId('inventory-item-name').click();
  }
}
