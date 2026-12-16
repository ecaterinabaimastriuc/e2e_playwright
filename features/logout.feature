@logout @e2e
Feature: Logout

  Scenario: Logging out returns to the login page
    Given the "standard user" is logged in
    When the user logs out
    Then the "login" page should be open
    And the login form should be visible

  Scenario: A logged out user cannot open protected pages
    Given the "standard user" is logged in
    When the user logs out
    And the user opens "cart.html" directly
    Then the error "Epic sadface: You can only access '/cart.html' when you are logged in." should be shown
