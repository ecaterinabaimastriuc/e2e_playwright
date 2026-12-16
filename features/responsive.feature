@mobile
Feature: Mobile viewport

  The store must stay usable on a phone-sized screen.

  Background:
    Given the "standard user" is logged in

  @positive
  Scenario: Layout fits a phone screen
    Then the viewport should be narrower than 500 pixels
    And the page should not scroll horizontally
    And the products should be listed

  @positive
  Scenario: A phone shopper can add an item to the cart
    When the user adds 1 item to the cart
    Then the cart badge should show 1

  @positive
  Scenario: A phone shopper can open the menu
    When the user opens the menu
    Then the menu should be open

  @positive
  Scenario: A phone shopper can log out
    When the user logs out
    Then the "login" page should be open
