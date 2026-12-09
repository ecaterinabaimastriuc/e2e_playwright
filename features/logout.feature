@logout @e2e
Feature: Logout

  Scenario: Logging out ends the session and protects pages
    Given I am logged in as the "standard" user
    When I log out
    Then I should be on the "login" page
    And I should see the login form
    When I open "cart.html" directly
    Then I should see the error "Epic sadface: You can only access '/cart.html' when you are logged in."
