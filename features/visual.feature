@visual
Feature: Visual regression

  Pages should look the same as their approved baseline screenshots.

  @positive
  Scenario: Login page looks as expected
    Given the user is on the login page
    Then the "login" page should match its visual baseline

  @positive
  Scenario: Login error state looks as expected
    Given the user is on the login page
    When the user submits the login form without entering credentials
    Then the "login-error" page should match its visual baseline

  @positive
  Scenario: Inventory page looks as expected
    Given the "standard user" is logged in
    Then the "inventory" page should match its visual baseline

  @positive
  Scenario: Cart page looks as expected
    Given the "standard user" is logged in
    And the user has 1 item in the cart
    When the user opens the cart
    Then the "cart" page should match its visual baseline

  @positive
  Scenario: Checkout overview looks as expected
    Given the user is ready to check out with 1 item
    When the user continues with their customer details
    Then the "checkout-overview" page should match its visual baseline
