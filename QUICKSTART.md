# Quick Start Guide

## Setup

1. Navigate to the project directory:
   ```bash
   cd c:/D_Drive/Petplan/PlaywrightProjectUsingClaude
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

## Run Tests

### Option 1: Run All Tests
```bash
npm test
```
This will run all 13 test cases across 3 browsers (Chromium, Firefox, WebKit) = 39 total test executions.

### Option 2: Run Tests with UI (Recommended for first time)
```bash
npm run test:ui
```
Opens an interactive UI where you can run tests, see real-time results, and inspect elements.

### Option 3: Run Tests in Debug Mode
```bash
npm run test:debug
```
Launches Playwright Inspector for step-by-step debugging.

### Option 4: Run Tests in Headed Mode (see browser)
```bash
npm run test:headed
```

## Test Files Overview

| File | Tests | Description |
|------|-------|-------------|
| `tests/login.spec.js` | 3 | Login functionality with valid/invalid credentials |
| `tests/products.spec.js` | 4 | Product browsing, adding to cart |
| `tests/cart.spec.js` | 3 | Cart operations (remove, continue shopping) |
| `tests/checkout.spec.js` | 3 | Complete checkout flow, error handling |

## 13 Test Cases

### Login Tests (TC001-TC003)
- ✅ Successful login with valid credentials
- ❌ Login with invalid username (error handling)
- ❌ Login with invalid password (error handling)

### Products Tests (TC004-TC007)
- ✅ View all products on products page
- ✅ Add single product to cart
- ✅ Add multiple products to cart
- ✅ Verify product prices are displayed

### Cart Tests (TC008-TC010)
- ✅ Remove item from cart
- ✅ Verify cart is empty after removing all items
- ✅ Continue shopping from cart

### Checkout Tests (TC011-TC013)
- ✅ Complete full checkout flow
- ❌ Checkout with missing first name (error validation)
- ✅ Cancel checkout and return to products

## Page Object Model

The project uses Page Object Model (POM) pattern:

```
pages/
├── LoginPage.js      → Handles login interactions
├── ProductsPage.js   → Handles product browsing
├── CartPage.js       → Handles cart operations
└── CheckoutPage.js   → Handles checkout flow
```

Each page object encapsulates:
- **Locators**: Element selectors
- **Methods**: User interactions (click, fill, navigate, etc.)
- **Assertions helpers**: Methods to verify page states

## Test Credentials

```
Username: standard_user
Password: secret_sauce
```

## Project Structure

```
PlaywrightProjectUsingClaude/
├── pages/                 # Page Object Model files
├── tests/                 # Test specification files
├── playwright.config.js   # Playwright configuration
├── package.json          # Dependencies and scripts
├── README.md             # Comprehensive documentation
└── QUICKSTART.md         # This file
```

## Common Commands

```bash
# Run specific test file
npx playwright test tests/login.spec.js

# Run specific test
npx playwright test tests/login.spec.js -g "Successful login"

# Run on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox

# Run in headed mode
npx playwright test --headed

# Generate HTML report
npx playwright show-report

# Generate test code
npx playwright codegen https://www.saucedemo.com
```

## Tips & Tricks

1. **UI Mode is your friend**: Use `npm run test:ui` to see tests running in real-time
2. **Inspector**: Press `Ctrl+Shift+I` while recording/debugging to inspect elements
3. **Report**: After running tests, check the HTML report with `npx playwright show-report`
4. **Screenshots**: Failed tests automatically capture screenshots in `test-results/`
5. **Video**: Tests are recorded as videos on failure (see `test-results/`)

## Troubleshooting

### "npm: command not found"
Install Node.js from https://nodejs.org/

### Tests timing out
- Check if saucedemo.com is accessible
- Increase timeout in `playwright.config.js` → `use.navigationTimeout`

### Browser not found
```bash
npx playwright install
```

### Element not found errors
- Use `npx playwright codegen https://www.saucedemo.com` to record and inspect elements
- Check if the website structure has changed

## Next Steps

1. Run `npm run test:ui` to see tests in action
2. Explore the test files to understand the POM pattern
3. Modify tests based on your needs
4. Add more test cases by creating new test files in `tests/`

## Documentation

- Full documentation: See [README.md](./README.md)
- Playwright docs: https://playwright.dev
- SauceDemo app: https://www.saucedemo.com
