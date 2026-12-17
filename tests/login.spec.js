const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');

test.describe('Login Tests', () => {
  let loginPage;
  let productsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigate();
  });

  test('@smoke TC001: Successful login with valid credentials', async ({ page }) => {
    // Arrange
    const username = 'standard_user';
    const password = 'secret_sauce';

    // Act
    await loginPage.login(username, password);

    // Assert
    await page.waitForURL('**/inventory.html');
    expect(page.url()).toContain('inventory.html');
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('@regression TC002: Login with invalid username', async ({ page }) => {
    // Arrange
    const username = 'invalid_user';
    const password = 'secret_sauce';

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username and password do not match');
  });

  test('@regression TC003: Login with invalid password', async ({ page }) => {
    // Arrange
    const username = 'standard_user';
    const password = 'wrong_password';

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);
  });

   test('TC004: Login with @regression invalid password', async ({ page }) => {
    // Arrange
    const username = 'standard_user';
    const password = 'wrong_password';

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);
  });
});
