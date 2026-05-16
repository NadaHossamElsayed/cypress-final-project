Feature: Account Dashboard and Profile Management
  As a registered user
  I want to update my information and view history
  So that my profile remains up to date

  Background:
    Given I am authenticated and on profile page

  Scenario: [TC-012] Update user profile successfully
    When I update my first name to a dynamic auto-generated name
    Then The profile page title should still be visible
    And The first name field should remain editable

  Scenario: [TC-013] Update address details successfully
    When I update my address with data from fixtures
    Then A success alert should appear
    And Address fields should remain visible

  Scenario: [TC-014] View individual invoice details
    Given I navigate to the invoices page
    When I click on the invoice details button if available
    Then The invoice detail route should load
    And The download invoice button should be visible

  Scenario: [TC-015] Remove item from favorites dynamically
    Given I navigate to the favorites page
    When I delete a favorite item if available
    Then The favorites count should decrease by one