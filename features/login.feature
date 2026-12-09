@login
Feature: Login

  As a shopper I want to log in so that I can use the store.

  Background:
    Given I am on the login page

  @positive @smoke
  Scenario: Standard user logs in successfully
    When I log in as the "standard" user
    Then I should be on the "inventory" page
    And I should see 6 products

  @negative
  Scenario: Locked out user is blocked
    When I log in as the "locked out" user
    Then I should see the error "Epic sadface: Sorry, this user has been locked out."
    And I should not be on the "inventory" page

  @negative
  Scenario: Wrong password is rejected
    When I log in as the "standard" user with password "wrong_password"
    Then I should see the error "Epic sadface: Username and password do not match any user in this service"

  @negative
  Scenario: Username is required
    When I submit the login form without entering credentials
    Then I should see the error "Epic sadface: Username is required"

  @negative
  Scenario: Password is required
    When I submit the login form with only the "standard" username
    Then I should see the error "Epic sadface: Password is required"

  @negative
  Scenario Outline: Protected pages require a login
    When I open "<page>" directly
    Then I should be on the "login" page
    And I should see the error "Epic sadface: You can only access '/<page>' when you are logged in."

    Examples:
      | page           |
      | inventory.html |
      | cart.html      |
