import { Locator } from '@playwright/test';

/**
 * Highlights a given locator by applying custom CSS styles.
 */
export async function highlight(locator: Locator) {
  await locator.evaluate((el: HTMLElement) => {
    el.style.backgroundColor = 'iceblue';
    el.style.border = '2px solid blue';
    el.style.padding = '2px';
    el.style.borderRadius = '4px';
  });
}
