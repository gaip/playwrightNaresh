<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Playwright E2E Testing Framework - Copilot Instructions

This workspace contains a comprehensive Playwright testing framework with TypeScript. Here are the key patterns and conventions to follow:

## Project Structure

- `pages/` - Page Object Model classes (BasePage, HomePage, LoginPage)
- `tests/` - Test specification files (*.spec.ts)
- `utils/` - Helper utilities and test data
- `playwright.config.ts` - Main Playwright configuration
- `.vscode/` - VS Code debug and extension configurations

## Code Patterns

### Page Object Model
- Extend `BasePage` for all page classes
- Use `readonly` for locators
- Include `data-testid` attributes for reliable selectors
- Implement common actions as methods

### Test Structure
- Use `test.describe()` for grouping related tests
- Implement `test.beforeEach()` for setup
- Use meaningful test descriptions
- Follow AAA pattern (Arrange, Act, Assert)

### Naming Conventions
- Page classes: `HomePage.ts`, `LoginPage.ts`
- Test files: `home.spec.ts`, `login.spec.ts`
- Utility files: `TestData.ts`, `TestHelpers.ts`

## Best Practices

1. **Selectors**: Prefer `data-testid` attributes
2. **Waiting**: Use `waitForLoadState()` and proper wait strategies
3. **Assertions**: Use Playwright's `expect()` for better error messages
4. **Independence**: Each test should be self-contained
5. **Documentation**: Include clear comments for complex logic

## Available Scripts

- `npm test` - Run all tests
- `npm run test:headed` - Run with browser visible
- `npm run test:debug` - Debug mode
- `npm run test:ui` - Interactive UI mode
- `npm run show-report` - View HTML reports

## Configuration

- Cross-browser testing enabled (Chromium, Firefox, WebKit)
- Mobile viewport testing (iOS Safari, Android Chrome)
- HTML reporting with screenshots and traces
- GitHub Actions CI/CD workflow included

When generating code, follow these patterns and maintain consistency with the existing codebase.