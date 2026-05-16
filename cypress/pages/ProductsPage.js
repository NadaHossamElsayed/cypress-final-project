class ProductsPage {
  get searchInput() { return cy.get('[data-test="search-query"]'); }
  get searchSubmitBtn() { return cy.get('[data-test="search-submit"]'); }
  get searchCaption() { return cy.get('[data-test="search-caption"]'); }
  get searchTerm() { return cy.get('[data-test="search-term"]'); }
  get productCards() { return cy.get('[data-test^="product-"]'); }
  get productName() { return cy.get('[data-test="product-name"]'); }
  get productPrice() { return cy.get('[data-test="product-price"]'); }
  get sortDropdown() { return cy.get('[data-test="sort"]'); }
  get productDescription() { return cy.get('[data-test="product-description"]'); }
  get addToCartBtn() { return cy.get('button[data-test="add-to-cart"]'); }

  visit() {
    cy.visit("/");
  }

  search(name) {
    this.searchInput.clear().type(name);
    this.searchSubmitBtn.click();
  }

  filterByCategory(category) {
    cy.contains("label", category).find('input[type="checkbox"]').check();
  }

  sort(value) {
    this.sortDropdown.select(value);
  }

  viewDetails(name) {
    cy.contains(name).click();
  }
}

export default new ProductsPage();