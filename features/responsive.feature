@mobile
Feature: Mobile viewport

  The store must stay usable on a phone-sized screen.

  Background:
    Given I am logged in as the "standard" user

  @positive
  Scenario: Layout fits a phone screen
    Then the viewport should be narrower than 500 pixels
    And the page should not scroll horizontally
    And the products should be listed

  @positive
  Scenario: A phone shopper can add an item to the cart
    When I add 1 item to the cart
    Then the cart badge should show 1

  @positive
  Scenario: A phone shopper can open the menu
    When I open the menu
    Then the menu should be open

  @positive
  Scenario: A phone shopper can log out
    When I log out
    Then the "login" page should be open
