@logout @e2e
Feature: Logout

  Scenario: Logging out returns to the login page
    Given I am logged in as the "standard" user
    When I log out
    Then the "login" page should be open
    And the login form should be visible

  Scenario: A logged out user cannot open protected pages
    Given I am logged in as the "standard" user
    When I log out
    And I open "cart.html" directly
    Then the error "Epic sadface: You can only access '/cart.html' when you are logged in." should be shown
