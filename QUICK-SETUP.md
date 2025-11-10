# 🚀 Quick Setup Checklist

## Prerequisites
- [ ] Node.js 18+ installed
- [ ] npm or yarn available
- [ ] Git initialized

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Install Playwright Browsers
```bash
npx playwright install
```

### 3. Install System Dependencies (Linux only)
```bash
npx playwright install-deps
```

## Verification Steps

### 4. Run Your First Test
```bash
npm test
```

### 5. Run Tests in Headed Mode
```bash
npm run test:headed
```

### 6. Open Test UI
```bash
npm run test:ui
```

### 7. View HTML Report
```bash
npm run show-report
```

## VS Code Setup

### 8. Install Recommended Extensions
- Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
- Run `Extensions: Show Recommended Extensions`
- Install all recommended extensions

### 9. Configure Debugging
- Open `.vscode/launch.json`
- Set breakpoints in test files
- Press `F5` to start debugging

## Project Customization

### 10. Update Configuration
- [ ] Edit `playwright.config.ts` for your base URL
- [ ] Update test data in `utils/TestData.ts`
- [ ] Modify page objects in `pages/` directory

### 11. Create Your First Custom Test
- [ ] Create new page object for your application
- [ ] Write tests using the Page Object Model
- [ ] Run and verify your custom tests

## Troubleshooting

### Common Issues

**TypeScript errors after creation:**
```bash
npm install  # Resolves missing @playwright/test types
```

**Browser not found:**
```bash
npx playwright install
```

**Tests timeout:**
- Check `playwright.config.ts` timeout settings
- Verify your application is running on the correct URL
- Ensure selectors are correct

**Permission errors (Linux/Mac):**
```bash
sudo npx playwright install-deps
```

## Quick Commands Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Run with browser visible |
| `npm run test:debug` | Debug mode |
| `npm run test:ui` | Interactive UI mode |
| `npm run test:chromium` | Chromium only |
| `npm run test:firefox` | Firefox only |
| `npm run test:webkit` | WebKit only |
| `npm run test:mobile` | Mobile devices |
| `npm run show-report` | View HTML report |

## Next Steps

✅ **Framework is ready!**

Now you can:
1. Customize page objects for your application
2. Write tests specific to your use cases
3. Set up CI/CD in your repository
4. Add visual regression testing
5. Integrate with your existing development workflow

For detailed explanations, see [STEP-BY-STEP-GUIDE.md](./STEP-BY-STEP-GUIDE.md)