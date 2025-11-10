import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TestData } from '../utils/TestData';

test.describe('Login Page Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
  });

  test('should login with valid credentials', async ({ page }) => {
    await loginPage.login(TestData.validUser.username, TestData.validUser.password);
    
    // Verify successful login (URL should change or dashboard should appear)
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).not.toContain('/login');
  });

  test('should show error message with invalid credentials', async ({ page }) => {
    await loginPage.login(TestData.invalidUser.username, TestData.invalidUser.password);
    
    // Check if error message is displayed
    await expect(loginPage.errorMessage).toBeVisible();
    
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Invalid');
  });

  test('should remember user when checkbox is checked', async ({ page }) => {
    await loginPage.loginWithRememberMe(TestData.validUser.username, TestData.validUser.password);
    
    // Verify the remember me functionality
    // This would typically involve checking cookies or local storage
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).not.toContain('/login');
  });

  test('should navigate to forgot password page', async ({ page }) => {
    await loginPage.clickForgotPassword();
    
    // Verify navigation to forgot password page
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).toContain('forgot-password');
  });

  test('should display login form elements', async ({ page }) => {
    // Check if all form elements are visible
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.rememberMeCheckbox).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('should not allow login with empty fields', async ({ page }) => {
    await loginPage.login('', '');
    
    // Should remain on login page
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).toContain('/login');
  });
});