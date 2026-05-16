class CartPage {
  get cartNavBtn() { return cy.get('[data-test="nav-cart"]'); }
  get cartQuantityBadge() { return cy.get('[data-test="cart-quantity"]'); }
  get productRows() { return cy.get('table tbody TR'); }
  get quantityInput() { return cy.get('[data-test="product-quantity"]'); }
  get proceedToCheckoutBtn() { return cy.get('[data-test="proceed-1"]'); }
  get proceedToBillingBtn() { return cy.get('[data-test="proceed-2"]'); }
  get proceedToPaymentBtn() { return cy.get('[data-test="proceed-3"]'); }
  get paymentMethodDropdown() { return cy.get('[data-test="payment-method"]'); }
  get accountNameInput() { return cy.get('[data-test="account-name"]'); }
  get accountNumberInput() { return cy.get('[data-test="account-number"]'); }
  get finishCheckOutBtn() { return cy.get('[data-test="finish"]'); }
  get successAlert() { return cy.get('.alert-success'); }

  visit() {
    this.cartNavBtn.click();
  }

  changeQuantity(qty) {
    this.quantityInput.clear().type(qty).type('{enter}');
  }

  checkoutSteps(paymentMethod, accountName, accountNumber) {
    this.proceedToCheckoutBtn.click();
    this.proceedToBillingBtn.click();
    this.proceedToPaymentBtn.click();
    this.paymentMethodDropdown.select(paymentMethod);
    this.accountNameInput.type(accountName);
    this.accountNumberInput.type(accountNumber);
    this.finishCheckOutBtn.click();
  }
}

export default new CartPage();