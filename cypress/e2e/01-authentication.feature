Feature: Authentication and Login
  As a registered user
  I want to login and logout of the system
  So that I can manage my account securely

  Background:
    Given I load the user fixtures

  Scenario: [TC-001] Successful login with valid credentials
    Given I am on the login page
    When I login with valid credentials
    Then I should be redirected to the account page
    And The page title should display "My account"
    And The navigation menu should be visible

  Scenario: [TC-002] Display error message with invalid credentials
    Given I am on the login page
    When I login with invalid email and password
    Then I should see the invalid credentials error message
    And I should remain on the login page
    And The email input field should still be visible

  Scenario: [TC-003] Successful logout
    Given I am logged into the system
    When I click on logout
    Then I should be logged out successfully
    And The navigation menu should not exist
    And The sign-in link should be visible