@a11y @reflow
Feature: Reflow at small widths

  Content must reflow without horizontal scrolling at a 320 pixel wide viewport,
  which is what a 400% zoom on a 1280 pixel screen produces (WCAG 1.4.10).

  Background:
    Given I use a viewport of 320 by 256 pixels

  @positive
  Scenario: Inventory page reflows
    Given I am logged in as the "standard" user
    Then the page should not scroll horizontally

  @positive
  Scenario: Cart page reflows
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    When I open the cart
    Then the page should not scroll horizontally

  @positive
  Scenario: Checkout form reflows
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    When I open the cart
    And I proceed to checkout
    Then the page should not scroll horizontally

  @positive
  Scenario: Login page reflows
    Given I am on the login page
    Then the page should not scroll horizontally
