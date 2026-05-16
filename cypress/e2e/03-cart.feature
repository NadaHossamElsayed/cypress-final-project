Feature: Shopping Cart and Checkout Flow
  As a customer
  I want to manage items in my cart and checkout
  So that I can purchase tools successfully

  Background:
    Given I load the product and checkout fixtures
    And I add a product to the cart

  Scenario: [TC-008] Add product to cart successfully
    When I view the shopping cart
    Then The cart badge should display "1"
    And The cart table should display the added product

  Scenario: [TC-009] Increase product quantity in cart
    Given I view the shopping cart
    When I change the product quantity to "3"
    Then The cart badge should update to "3"

  Scenario: [TC-010] Remove item from cart by clearing quantity
    Given I view the shopping cart
    When I change the product quantity to "0"
    Then The cart table should be empty

  Scenario: [TC-011] Checkout successfully with valid payment
    Given I am logged in during checkout
    And I view the shopping cart
    When I proceed through checkout with "Bank Transfer" and account info
    Then A success message "Payment was successful" should be displayed