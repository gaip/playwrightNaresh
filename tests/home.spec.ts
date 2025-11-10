import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { TestData } from '../utils/TestData';

test.describe('Home Page Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigateToHome();
  });

  test('should display the home page correctly', async ({ page }) => {
    // Check if the logo is visible
    await expect(homePage.logo).toBeVisible();
    
    // Verify the page title
    const title = await homePage.getTitle();
    expect(title).toContain('Home');
    
    // Check if search input is present
    await expect(homePage.searchInput).toBeVisible();
  });

  test('should perform search functionality', async ({ page }) => {
    const searchQuery = TestData.searchQueries[0];
    
    // Perform search
    await homePage.search(searchQuery);
    
    // Verify search was performed (URL should change or results should appear)
    const currentUrl = await homePage.getCurrentUrl();
    expect(currentUrl).toContain(searchQuery.toLowerCase());
  });

  test('should navigate through menu items', async ({ page }) => {
    // Test navigation functionality
    await homePage.clickNavigationItem('About');
    
    // Verify navigation occurred
    const currentUrl = await homePage.getCurrentUrl();
    expect(currentUrl).toContain('about');
  });

  test('should have proper search placeholder', async ({ page }) => {
    const placeholder = await homePage.getSearchPlaceholder();
    expect(placeholder).toBeTruthy();
    expect(placeholder).toContain('Search');
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Reload page to apply mobile styles
    await page.reload();
    await homePage.waitForLoadState();
    
    // Check if mobile-specific elements are visible
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.searchInput).toBeVisible();
  });
});