@visual
Feature: Visual regression

  Pages should look the same as their approved baseline screenshots.

  @positive
  Scenario: Login page looks as expected
    Given I am on the login page
    Then the "login" page should match its visual baseline

  @positive
  Scenario: Login error state looks as expected
    Given I am on the login page
    When I submit the login form without entering credentials
    Then the "login-error" page should match its visual baseline

  @positive
  Scenario: Inventory page looks as expected
    Given I am logged in as the "standard" user
    Then the "inventory" page should match its visual baseline

  @positive
  Scenario: Cart page looks as expected
    Given I am logged in as the "standard" user
    And I have 1 item in my cart
    When I open the cart
    Then the "cart" page should match its visual baseline

  @positive
  Scenario: Checkout overview looks as expected
    Given I am ready to check out with 1 item
    When I continue with my customer details
    Then the "checkout-overview" page should match its visual baseline
