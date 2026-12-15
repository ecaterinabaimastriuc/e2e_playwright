import { Page } from '@playwright/test';

const controls = 'a[href], button, input:not([type="hidden"]), select, textarea';

export class ViewportComponent {
  constructor(private readonly page: Page) {}

  async resize(width: number, height: number): Promise<void> {
    await this.page.setViewportSize({ width, height });
  }

  async scrollsHorizontally(): Promise<boolean> {
    return this.page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
  }

  /** Visible controls that extend past the left or right edge of the screen. */
  async controlsOutsideScreen(): Promise<string[]> {
    return this.page.evaluate((selector) => {
      const width = document.documentElement.clientWidth;
      return [...document.querySelectorAll<HTMLElement>(selector)]
        .filter((el) => el.checkVisibility({ checkVisibilityCSS: true }) && !el.closest('[aria-hidden="true"]'))
        .map((el) => ({ el, box: el.getBoundingClientRect() }))
        .filter(({ box }) => box.width > 0 && box.height > 0 && (box.left < -1 || box.right > width + 1))
        .map(({ el }) => el.getAttribute('data-test') ?? el.tagName.toLowerCase());
    }, controls);
  }

  /**
   * Buttons and fields that fail WCAG 2.2 SC 2.5.8: smaller than the minimum size and, under the
   * spacing exception, a circle of that diameter centred on them touches another control or
   * another undersized control's circle.
   */
  async controlsFailingTargetSize(size: number): Promise<string[]> {
    return this.page.evaluate(
      ({ selector, min }) => {
        const radius = min / 2;
        const targets = [...document.querySelectorAll<HTMLElement>(selector)]
          .filter((el) => el.checkVisibility({ checkVisibilityCSS: true }) && !el.closest('[aria-hidden="true"]'))
          .map((el) => ({ el, box: el.getBoundingClientRect() }))
          .filter(({ box }) => box.width > 0 && box.height > 0);
        const centre = (box: DOMRect) => ({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
        const undersized = targets.filter(
          ({ el, box }) => el.tagName !== 'A' && (box.width < min || box.height < min),
        );

        return undersized
          .filter(({ el, box }) => {
            const c = centre(box);
            const touchesTarget = targets.some((other) => {
              if (other.el === el) return false;
              const dx = Math.max(other.box.left - c.x, 0, c.x - other.box.right);
              const dy = Math.max(other.box.top - c.y, 0, c.y - other.box.bottom);
              return Math.hypot(dx, dy) < radius;
            });
            const touchesCircle = undersized.some((other) => {
              if (other.el === el) return false;
              const o = centre(other.box);
              return Math.hypot(o.x - c.x, o.y - c.y) < min;
            });
            return touchesTarget || touchesCircle;
          })
          .map(({ el }) => el.getAttribute('data-test') ?? el.tagName.toLowerCase());
      },
      { selector: controls, min: size },
    );
  }
}
