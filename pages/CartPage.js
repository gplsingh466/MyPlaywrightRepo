const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.removeButtons = page.locator('button[data-test*="remove"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getCartItemNames() {
    return await this.cartItemNames.allTextContents();
  }

  async removeItemFromCart(productName) {
    const cartItem = this.page.locator(`.cart_item:has-text("${productName}")`);
    const removeButton = cartItem.locator('button[data-test*="remove"]');
    await removeButton.click();
  }

  async removeItemByIndex(index) {
    await this.removeButtons.nth(index).click();
  }

  async isCheckoutButtonVisible() {
    return await this.checkoutButton.isVisible();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  async clickContinueShopping() {
    await this.continueShoppingButton.click();
  }

  async isCartEmpty() {
    return await this.cartItems.count() === 0;
  }

  async isBadgeVisible() {
    return await this.cartBadge.isVisible();
  }
}

module.exports = CartPage;
