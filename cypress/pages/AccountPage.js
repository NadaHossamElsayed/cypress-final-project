class AccountPage {
  get firstNameInput() { return cy.get('input[data-test="first-name"]'); }
  get updateProfileSubmitBtn() { return cy.get('button[data-test="update-profile-submit"]'); }
  get pageTitle() { return cy.get('[data-test="page-title"]'); }
  get streetInput() { return cy.get('input[data-test="street"]'); }
  get cityInput() { return cy.get('input[data-test="city"]'); }
  get postalCodeInput() { return cy.get('input[data-test="postal_code"]'); }
  get countryInput() { return cy.get('input[data-test="country"]'); }
  get favoriteItems() { return cy.get('[data-test^="favorite-"]'); }
  get deleteFavoriteBtn() { return cy.get('button[data-test="delete"]'); }

  visitProfile() {
    cy.visit("/account/profile");
  }

  visitInvoices() {
    cy.visit("/account/invoices");
  }

  visitFavorites() {
    cy.visit("/account/favorites");
  }

  updateProfileName(name) {
    this.firstNameInput.clear().type(name);
    this.updateProfileSubmitBtn.click();
  }

  updateAddress(street, city, postcode, country) {
    this.streetInput.clear().type(street);
    this.cityInput.clear().type(city);
    this.postalCodeInput.clear().type(postcode);
    this.countryInput.clear().type(country);
    this.updateProfileSubmitBtn.click();
  }
}

export default new AccountPage();