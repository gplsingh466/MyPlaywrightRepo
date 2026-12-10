const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');

test.describe('Products Page Tests', () => {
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

  test('TC004: View all products on the products page', async ({ page }) => {
    // Act
    const productCount = await productsPage.getProductCount();

    // Assert
    expect(productCount).toBeGreaterThan(0);
    expect(productCount).toBe(6); // SauceDemo has 6 products
  });

  test('TC005: Add single product to cart', async ({ page }) => {
    // Arrange
    const productIndex = 0;

    // Act
    await productsPage.addProductToCartByIndex(productIndex);

    // Assert
    const isCartBadgeVisible = await productsPage.isCartBadgeVisible();
    expect(isCartBadgeVisible).toBe(true);
    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(1);
  });

  test('TC006: Add multiple products to cart', async ({ page }) => {
    // Arrange
    const productsToAdd = [0, 1, 2];

    // Act
    for (const index of productsToAdd) {
      await productsPage.addProductToCartByIndex(index);
    }

    // Assert
    const cartCount = await productsPage.getCartBadgeCount();
    expect(cartCount).toBe(3);

    // Verify cart items
    await productsPage.goToCart();
    const itemsInCart = await cartPage.getCartItemCount();
    expect(itemsInCart).toBe(3);
  });

  test('TC007: Verify product prices are displayed', async ({ page }) => {
    // Act
    const prices = await productsPage.getProductPrices();

    // Assert
    expect(prices.length).toBeGreaterThan(0);
    prices.forEach(price => {
      expect(typeof price).toBe('number');
      expect(price).toBeGreaterThan(0);
    });
  });
});
