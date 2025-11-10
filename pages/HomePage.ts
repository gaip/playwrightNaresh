import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly logo: Locator;
  readonly navigationMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.searchButton = page.locator('[data-testid="search-button"]');
    this.logo = page.locator('[data-testid="logo"]');
    this.navigationMenu = page.locator('[data-testid="navigation-menu"]');
  }

  async navigateToHome() {
    await this.goto('/');
    await this.waitForLoadState();
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
    await this.waitForLoadState();
  }

  async isLogoVisible(): Promise<boolean> {
    return await this.logo.isVisible();
  }

  async getSearchPlaceholder(): Promise<string | null> {
    return await this.searchInput.getAttribute('placeholder');
  }

  async clickNavigationItem(itemName: string) {
    await this.navigationMenu.locator(`text=${itemName}`).click();
    await this.waitForLoadState();
  }
}