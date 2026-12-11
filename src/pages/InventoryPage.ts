import { Locator, Page, expect } from '@playwright/test';
import { Product } from '../data/products';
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

  addToCartButton(product: Product): Locator {
    return this.page.getByTestId(`add-to-cart-${product.id}`);
  }

  removeButton(product: Product): Locator {
    return this.page.getByTestId(`remove-${product.id}`);
  }

  async addToCart(product: Product): Promise<void> {
    await this.addToCartButton(product).click();
    await expect(this.removeButton(product)).toBeVisible();
  }

  async removeFromCart(product: Product): Promise<void> {
    await this.removeButton(product).click();
    await expect(this.addToCartButton(product)).toBeVisible();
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
}
