# Playwright E2E Testing Framework

A comprehensive end-to-end testing framework built with Playwright and TypeScript, featuring cross-browser testing, mobile viewport support, Page Object Model patterns, and CI/CD integration.

## 🚀 Features

- **Cross-browser testing**: Chromium, Firefox, WebKit (Safari)
- **Mobile testing**: iOS Safari and Android Chrome viewports
- **TypeScript support**: Full type safety and IntelliSense
- **Page Object Model**: Maintainable and reusable test patterns
- **HTML Reports**: Beautiful test reports with screenshots and traces
- **CI/CD Ready**: GitHub Actions workflow included
- **VS Code Integration**: Debug configuration and recommended extensions
- **Parallel Execution**: Fast test execution with configurable workers

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd playwright-e2e-tests
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Install system dependencies (Linux only)**
   ```bash
   npx playwright install-deps
   ```

## 🏃‍♂️ Quick Start

### Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode (browser visible)
npm run test:headed

# Run tests with UI mode (interactive)
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run tests for specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run mobile tests
npm run test:mobile

# Run tests in parallel
npm run test:parallel
```

### Viewing Results

```bash
# Show HTML report
npm run show-report
```

## 📁 Project Structure

```
playwright-e2e-tests/
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI/CD workflow
├── .vscode/
│   ├── extensions.json             # Recommended extensions
│   ├── launch.json                 # Debug configurations
│   └── settings.json               # VS Code settings
├── pages/
│   ├── BasePage.ts                 # Base page class
│   ├── HomePage.ts                 # Home page object
│   └── LoginPage.ts                # Login page object
├── tests/
│   ├── home.spec.ts                # Home page tests
│   └── login.spec.ts               # Login tests
├── utils/
│   ├── TestData.ts                 # Test data constants
│   └── TestHelpers.ts              # Helper functions
├── playwright.config.ts            # Playwright configuration
├── package.json                    # Dependencies and scripts
└── tsconfig.json                   # TypeScript configuration
```

## 🧪 Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Feature Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigateToHome();
  });

  test('should verify page functionality', async ({ page }) => {
    // Test implementation
    await expect(homePage.logo).toBeVisible();
  });
});
```

### Page Object Model Example

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.searchButton = page.locator('[data-testid="search-button"]');
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
    await this.waitForLoadState();
  }
}
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
BASE_URL=http://localhost:3000
CI=false
```

### Browser Configuration

Edit `playwright.config.ts` to customize:

- Base URL
- Timeouts
- Retry settings
- Reporter options
- Browser-specific settings

## 🐛 Debugging

### VS Code Integration

1. Install recommended extensions
2. Set breakpoints in your test files
3. Use "Debug Playwright Tests" configuration
4. Step through tests with full debugging support

### Playwright Inspector

```bash
# Debug specific test
npx playwright test --debug

# Debug with headed browser
npx playwright test --headed --debug
```

### Trace Viewer

```bash
# View traces for failed tests
npx playwright show-trace test-results/path-to-trace.zip
```

## 📊 Reporting

### HTML Reports

- Automatically generated after test runs
- Located in `playwright-report/`
- Includes screenshots, videos, and traces
- View with `npm run show-report`

### CI/CD Reports

- JSON and JUnit reports for CI integration
- Test artifacts uploaded to GitHub Actions
- 30-day retention for reports and screenshots

## 🚀 CI/CD

### GitHub Actions

The included workflow (``.github/workflows/playwright.yml``) provides:

- Multi-Node.js version testing (18, 20)
- Cross-browser test execution
- Artifact upload for reports
- Parallel job execution
- Automatic browser installation

### Trigger Events

- Push to `main` or `develop` branches
- Pull requests to `main` or `develop`

## 🔧 Advanced Usage

### Custom Test Data

```typescript
// utils/TestData.ts
export class TestData {
  static readonly validUser = {
    username: 'test@example.com',
    password: 'SecurePassword123!'
  };
}
```

### Network Interception

```typescript
// Intercept API calls
await page.route('**/api/users', route => {
  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ users: [] })
  });
});
```

### Mobile Testing

```typescript
test('should work on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  // Test mobile-specific functionality
});
```

## 🤝 Best Practices

1. **Use Page Object Model**: Keep tests maintainable
2. **Data-testid attributes**: Reliable element selection
3. **Wait strategies**: Use proper waiting mechanisms
4. **Independent tests**: Each test should be isolated
5. **Meaningful assertions**: Clear and specific expectations
6. **Screenshot on failure**: Automatic visual debugging
7. **Parallel execution**: Optimize test execution time

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Run the test suite
5. Submit a pull request

## 🐛 Troubleshooting

### Common Issues

**Browser not found**
```bash
npx playwright install
```

**Tests timeout**
- Increase timeout values in `playwright.config.ts`
- Check network connectivity
- Verify selectors are correct

**Flaky tests**
- Add proper wait conditions
- Use `page.waitForLoadState()`
- Implement retry logic for unstable elements

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [VS Code Playwright Extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)

## 📄 License

MIT License - see LICENSE file for details.

---

**Happy Testing! 🎭**