@mobile
Feature: Mobile viewport

  The store must stay usable on a phone-sized screen.

  Background:
    Given I am logged in as the "standard" user

  @positive
  Scenario: Layout fits a phone screen
    Then the viewport should be narrower than 500 pixels
    And the page should not scroll horizontally
    And I should see products

  @positive
  Scenario: A phone shopper can add an item and log out
    When I add 1 item to the cart
    Then the cart badge should show 1
    When I log out
    Then I should be on the "login" page
