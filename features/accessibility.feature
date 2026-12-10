@a11y
Feature: Accessibility

  Pages should have no WCAG 2.1 A/AA violations that axe can detect automatically.

  @positive
  Scenario: Login page is accessible
    Given I am on the login page
    Then the "login" page should have no accessibility violations

  @positive
  Scenario: Login error state is accessible
    Given I am on the login page
    When I submit the login form without entering credentials
    Then the "login-error" page should have no accessibility violations

  @positive
  Scenario: Inventory page is accessible
    Given I am logged in as the "standard" user
    Then the "inventory" page should have no accessibility violations

  @positive
  Scenario: Cart page is accessible
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    When I open the cart
    Then the "cart" page should have no accessibility violations

  @positive
  Scenario: Checkout information page is accessible
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    When I open the cart
    And I proceed to checkout
    Then the "checkout-information" page should have no accessibility violations

  @positive
  Scenario: Checkout overview is accessible
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    When I open the cart
    And I proceed to checkout
    And I continue with my customer details
    Then the "checkout-overview" page should have no accessibility violations

  @positive
  Scenario: Order confirmation is accessible
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    When I open the cart
    And I proceed to checkout
    And I continue with my customer details
    And I finish the order
    Then the "checkout-complete" page should have no accessibility violations
