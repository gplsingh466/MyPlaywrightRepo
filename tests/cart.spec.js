const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');

test.describe('Shopping Cart Tests', () => {
  let loginPage;
  let productsPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    // Login before each test
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await page.waitForURL('**/inventory.html');
  });

  test('TC008: Remove item from cart', async ({ page }) => {
    // Arrange
    await productsPage.addProductToCartByIndex(0);
    await productsPage.addProductToCartByIndex(1);
    let cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(2);

    // Act
    await productsPage.goToCart();
    await cartPage.removeItemByIndex(0);

    // Assert
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);
  });

  test('TC009: Verify cart is empty after removing all items', async ({ page }) => {
    // Arrange
    await productsPage.addProductToCartByIndex(0);
    await productsPage.goToCart();

    // Act
    await cartPage.removeItemByIndex(0);

    // Assert
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
    const isBadgeVisible = await cartPage.isBadgeVisible();
    expect(isBadgeVisible).toBe(false);
  });

  test('TC010: Continue shopping from cart', async ({ page }) => {
    // Arrange
    await productsPage.addProductToCartByIndex(0);
    await productsPage.goToCart();

    // Act
    await cartPage.clickContinueShopping();

    // Assert
    await page.waitForURL('**/inventory.html');
    expect(page.url()).toContain('inventory.html');
  });
});
