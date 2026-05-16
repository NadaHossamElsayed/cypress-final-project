Cypress.Commands.add('loginViaAPI', (email, password) => {
  cy.request('POST', 'https://api.practicesoftwaretesting.com/users/login', {
    email: email,
    password: password
  }).then((response) => {
    window.localStorage.setItem('token', response.body.access_token);
  });
});