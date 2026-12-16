@inventory
Feature: Inventory and cart

  Background:
    Given the "standard user" is logged in

  @positive
  Scenario: Products can be sorted by price from low to high
    When the user sorts the products by "Price (low to high)"
    Then the products should be ordered by price ascending

  @positive
  Scenario: Adding products updates the cart badge
    Given the cart should be empty
    When the user adds 2 items to the cart
    Then the cart badge should show 2

  @positive
  Scenario: Removing a product updates the cart badge
    Given the user has 2 items in the cart
    When the user removes 1 item from the cart
    Then the cart badge should show 1

  @positive
  Scenario: Removing the last product empties the cart
    Given the user has 1 item in the cart
    When the user removes 1 item from the cart
    Then the cart should be empty