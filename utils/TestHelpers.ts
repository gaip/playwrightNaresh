import { Page } from '@playwright/test';

export class TestHelpers {
  static async waitForElement(page: Page, selector: string, timeout: number = 10000) {
    await page.waitForSelector(selector, { timeout });
  }

  static async scrollToElement(page: Page, selector: string) {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  static async clearAndType(page: Page, selector: string, text: string) {
    await page.locator(selector).clear();
    await page.locator(selector).fill(text);
  }

  static async takeFullPageScreenshot(page: Page, name: string) {
    await page.screenshot({ 
      path: `screenshots/${name}-full-page.png`, 
      fullPage: true 
    });
  }

  static async generateRandomEmail(): Promise<string> {
    const timestamp = Date.now();
    return `test${timestamp}@example.com`;
  }

  static async generateRandomString(length: number = 8): Promise<string> {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static async waitForNetworkIdle(page: Page, timeout: number = 30000) {
    await page.waitForLoadState('networkidle', { timeout });
  }

  static async interceptNetworkRequests(page: Page, urlPattern: string, response: any) {
    await page.route(urlPattern, route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response)
      });
    });
  }
}