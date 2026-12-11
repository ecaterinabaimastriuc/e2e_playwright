import { Locator, Page } from '@playwright/test';

export class KeyboardComponent {
  constructor(private readonly page: Page) {}

  async press(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  async type(text: string): Promise<void> {
    await this.page.keyboard.type(text);
  }

  async tabTo(target: Locator, maxPresses = 25): Promise<void> {
    for (let presses = 0; presses <= maxPresses; presses++) {
      if (await target.evaluate((el) => el === document.activeElement)) {
        return;
      }
      if (presses < maxPresses) {
        await this.page.keyboard.press('Tab');
      }
    }
    throw new Error(`Element was not reached with the keyboard within ${maxPresses} Tab presses`);
  }

  async hasVisibleFocusIndicator(target: Locator): Promise<boolean> {
    return target.evaluate((el) => {
      const style = getComputedStyle(el);
      const hasOutline = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
      return hasOutline || style.boxShadow !== 'none';
    });
  }
}
