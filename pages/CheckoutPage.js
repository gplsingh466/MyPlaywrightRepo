const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Checkout Step One locators
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.zipCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');

    // Checkout Step Two locators
    this.finishButton = page.locator('[data-test="finish"]');
    this.backButton = page.locator('[data-test="back-to-products"]');
    this.cartItems = page.locator('.cart_item');

    // Order complete locators
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
  }

  async fillCheckoutForm(firstName, lastName, zipCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.fill(zipCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }

  async getOrderConfirmationMessage() {
    return await this.completeHeader.textContent();
  }

  async isOrderConfirmationVisible() {
    return await this.completeHeader.isVisible();
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  async clickContinueShopping(){
    await this.continueShoppingButton.click();
  }
}

module.exports = CheckoutPage;
