class LoginPage {
  // الـ Selectors (العناصر)
  get emailInput() { return cy.get('[data-test="email"]'); }
  get passwordInput() { return cy.get('[data-test="password"]'); }
  get submitBtn() { return cy.get('[data-test="login-submit"]'); }
  get pageTitle() { return cy.get('[data-test="page-title"]'); }
  get navMenu() { return cy.get('[data-test="nav-menu"]'); }
  get emailError() { return cy.get('[data-test="email-error"]'); }
  get passwordError() { return cy.get('[data-test="password-error"]'); }
  get signOutBtn() { return cy.get('[data-test="nav-sign-out"]'); }
  get signInNav() { return cy.get('[data-test="nav-sign-in"]'); }

  // الـ Actions (العمليات)
  visit() {
    cy.visit("/auth/login");
  }

  login(email, password) {
    this.emailInput.clear().type(email);
    this.passwordInput.clear().type(password);
    this.submitBtn.click();
  }

  logout() {
    this.navMenu.click();
    this.signOutBtn.click();
    cy.wait(1000); // للتأكد من خروج السيستم تماماً
  }
}

export default new LoginPage();