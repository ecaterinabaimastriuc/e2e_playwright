import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
    this.backToProductsButton = page.getByTestId('back-to-products');
  }

  async fillCustomerInfo(info: CustomerInfo): Promise<void> {
    // The form can re-render right after the first input, wiping it; retry until all values stick.
    await expect(async () => {
      await this.firstNameInput.fill(info.firstName);
      await this.lastNameInput.fill(info.lastName);
      await this.postalCodeInput.fill(info.postalCode);
      await expect(this.firstNameInput).toHaveValue(info.firstName, { timeout: 500 });
      await expect(this.lastNameInput).toHaveValue(info.lastName, { timeout: 500 });
      await expect(this.postalCodeInput).toHaveValue(info.postalCode, { timeout: 500 });
    }).toPass();
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async getAmount(label: Locator): Promise<number> {
    const text = await label.innerText();
    return parseFloat(text.replace(/[^\d.]/g, ''));
  }
}
