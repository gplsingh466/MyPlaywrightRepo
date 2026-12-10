const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test.describe('Checkout Flow Tests', () => {
  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Login before each test
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    
    await page.waitForURL('**/inventory.html');

    // Add items to cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.addProductToCartByIndex(1);
  });

  test('TC011: Complete full checkout flow', async ({ page }) => {
    // Act - Go to cart
    await productsPage.goToCart();
    expect(page.url()).toContain('cart.html');

    // Act - Checkout
    await cartPage.clickCheckout();
    await page.waitForURL('**/checkout-step-one.html');

    // Fill checkout form
    await checkoutPage.fillCheckoutForm('John', 'Doe', '12345');
    await checkoutPage.clickContinue();
    await page.waitForURL('**/checkout-step-two.html');

    // Verify items in checkout overview
    const itemsCount = await checkoutPage.getCartItemsCount();
    expect(itemsCount).toBe(2);

    // Complete checkout
    await checkoutPage.clickFinish();
    await page.waitForURL('**/checkout-complete.html');

    // Assert
    const isConfirmationVisible = await checkoutPage.isOrderConfirmationVisible();
    expect(isConfirmationVisible).toBe(true);
    const confirmationMessage = await checkoutPage.getOrderConfirmationMessage();
    expect(confirmationMessage).toContain('Thank you');
  });

  test('TC012: Checkout with missing first name', async ({ page }) => {
    // Act
    await productsPage.goToCart();
    await cartPage.clickCheckout();
    await page.waitForURL('**/checkout-step-one.html');

    // Fill form without first name
    await checkoutPage.lastNameInput.fill('Doe');
    await checkoutPage.zipCodeInput.fill('12345');
    await checkoutPage.clickContinue();

    // Assert
    const isErrorVisible = await checkoutPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);
    const errorText = await checkoutPage.getErrorMessage();
    expect(errorText).toContain('required');
  });

  test('TC013: Cancel checkout and return to products', async ({ page }) => {
    // Act
    await productsPage.goToCart();
    await cartPage.clickCheckout();
    await page.waitForURL('**/checkout-step-one.html');

    // Cancel checkout
    await checkoutPage.clickCancel();

    // Assert
    await page.waitForURL('**/cart.html');
    expect(page.url()).toContain('/cart.html');

    await checkoutPage.clickContinueShopping();
    await expect(page).toHaveURL("/inventory.html");

  });
});
