const { expect } = require('@playwright/test');

class ProductsPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.productList = page.locator('.inventory_list');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.addToCartButtons = page.locator('button[data-test*="add-to-cart"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async getProductNameByIndex(index) {
    return await this.productNames.nth(index).textContent();
  }

  async addProductToCart(productName) {
    const product = this.page.locator(`.inventory_item:has-text("${productName}")`);
    const addButton = product.locator('button[data-test*="add-to-cart"]');
    await addButton.click();
  }

  async addProductToCartByIndex(index) {
    await this.addToCartButtons.nth(index).click();
  }

  async getCartBadgeCount() {
    const badge = await this.cartBadge.textContent();
    return parseInt(badge);
  }

  async isCartBadgeVisible() {
    return await this.cartBadge.isVisible();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async sortProducts(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
  }

  async getProductPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }
}

module.exports = ProductsPage;
