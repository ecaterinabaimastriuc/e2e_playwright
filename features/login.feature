@login
Feature: Login

  As a shopper, the user wants to log in so that they can use the store.

  Background:
    Given the user is on the login page

  @positive @smoke
  Scenario: Standard user logs in successfully
    When the "standard user" logs in
    Then the "inventory" page should be open
    And the products should be listed

  @negative
  Scenario: Locked out user is blocked
    When the "locked out user" logs in
    Then the error "Epic sadface: Sorry, this user     has been locked out." should be shown
        And the "inventory" page should not be open

  @negative
  Scenario: Wrong password is rejected
    When the "standard user" logs in with password "wrong_password"
    Then the error "Epic sadface: Username and password do not match any user in this service" should be shown

  @negative
  Scenario: Username is required
    When the user submits the login form without entering credentials
    Then the error "Epic sadface: Username is required" should be shown

  @negative
  Scenario: Password is required
    When the user submits the login form with only the username of the "standard user"
    Then the error "Epic sadface: Password is required" should be shown

  @negative
  Scenario Outline: Protected pages require a login
    When the user opens "<page>" directly
    Then the "login" page should be open
    And the error "Epic sadface: You can only access '/<page>' when you are logged in." should be shown

    Examples:
      | page           |
      | inventory.html |
      | cart.html      |
