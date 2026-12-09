import { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  protected readonly errorMessage: Locator;

  constructor(protected readonly page: Page) {
    this.errorMessage = page.getByTestId('error');
  }

  get error(): Locator {
    return this.errorMessage;
  }
}
