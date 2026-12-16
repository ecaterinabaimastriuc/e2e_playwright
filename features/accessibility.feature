@a11y
Feature: Accessibility

  Pages should have no WCAG 2.1 A/AA violations that axe can detect automatically.

  @positive
  Scenario: Login page is accessible
    Given the user is on the login page
    Then the "login" page should have no accessibility violations

  @positive
  Scenario: Login error state is accessible
    Given the user is on the login page
    When the user submits the login form without entering credentials
    Then the "login-error" page should have no accessibility violations

  @positive
  Scenario: Inventory page is accessible
    Given the "standard user" is logged in
    Then the "inventory" page should have no accessibility violations

  @positive
  Scenario: Cart page is accessible
    Given the "standard user" is logged in
    And the user has 1 item in the cart
    When the user opens the cart
    Then the "cart" page should have no accessibility violations

  @positive
  Scenario: Checkout information page is accessible
    Given the user is ready to check out with 1 item
    Then the "checkout-information" page should have no accessibility violations

  @positive
  Scenario: Checkout overview is accessible
    Given the user is on the order overview with 1 item
    Then the "checkout-overview" page should have no accessibility violations

  @positive
  Scenario: Order confirmation is accessible
    Given the user is on the order overview with 1 item
    When the user finishes the order
    Then the "checkout-complete" page should have no accessibility violations
