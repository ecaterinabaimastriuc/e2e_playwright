@inventory
Feature: Inventory and cart

  Background:
    Given I am logged in as the "standard" user

  @positive
  Scenario: Products can be sorted by price from low to high
    When I sort the products by "Price (low to high)"
    Then the products should be ordered by price ascending

  @positive
  Scenario: Adding and removing products updates the cart badge
    Given the cart should be empty
    When I add 2 items to the cart
    Then the cart badge should show 2
    When I remove 1 item from the cart
    Then the cart badge should show 1
    When I remove 1 item from the cart
    Then the cart should be empty