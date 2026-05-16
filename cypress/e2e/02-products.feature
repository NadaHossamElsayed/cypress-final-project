Feature: Product Browsing and Search
  As a customer
  I want to search, filter, and view products
  So that I can find what I want to buy

  Background:
    Given I load the product fixtures
    And I am on the home page

  Scenario: [TC-004] Search for a product successfully
    When I search for a product name from fixtures
    Then The search caption and term should match the product name
    And The matching product should be displayed
    And At least one product card should be visible

  Scenario: [TC-005] Filter products by category
    When I filter products by category from fixtures
    Then The category checkbox should be checked
    And Product cards should be rendered
    And The first product name should be visible

  Scenario: [TC-006] Sort products by price from low to high
    When I sort products by "price,asc"
    Then The sort dropdown value should be "price,asc"
    And The products should be sorted in ascending order of price

  Scenario: [TC-007] View full product details page
    Given I search and click on a product name
    Then The product name should be visible on details page
    And The product description should be visible
    And The add to cart button should be available