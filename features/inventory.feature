@inventory
Feature: Inventory and cart

  Background:
    Given I am logged in as the "standard" user

  @positive
  Scenario: Products can be sorted by price from low to high
    When I sort the products by "Price (low to high)"
    Then the products should be ordered by price ascending

  @positive
  Scenario: Adding products updates the cart badge
    Given the cart should be empty
    When I add 2 items to the cart
    Then the cart badge should show 2

  @positive
  Scenario: Removing a product updates the cart badge
    Given I have 2 items in my cart
    When I remove 1 item from the cart
    Then the cart badge should show 1

  @positive
  Scenario: Removing the last product empties the cart
    Given I have 1 item in my cart
    When I remove 1 item from the cart
    Then the cart should be empty