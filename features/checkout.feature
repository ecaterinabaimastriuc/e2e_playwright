@checkout
Feature: Checkout

  Background:
    Given I am logged in as the "standard" user

  @negative
  Scenario Outline: Customer information is required
    Given I have "Sauce Labs Backpack" in my cart
    And I open the cart
    And I proceed to checkout
    When I continue with first name "<first name>", last name "<last name>" and postal code "<postal code>"
    Then I should see the error "<error>"
    And I should be on the "checkout step one" page

    Examples:
      | first name | last name | postal code | error                          |
      |            |           |             | Error: First Name is required  |
      | John       |           |             | Error: Last Name is required   |
      | John       | Doe       |             | Error: Postal Code is required |

  @e2e @positive @smoke
  Scenario: Shopper completes a purchase
    Given I have "Sauce Labs Backpack" in my cart
    And I have "Sauce Labs Bolt T-Shirt" in my cart
    And the cart badge should show 2
    When I open the cart
    Then the cart should list:
      | Sauce Labs Backpack     |
      | Sauce Labs Bolt T-Shirt |
    When I proceed to checkout
    And I continue with my customer details
    Then I should be on the "checkout overview" page
    And the item total should be "$45.98"
    And the order total should be the item total plus tax
    When I finish the order
    Then I should be on the "checkout complete" page
    And I should see the order confirmation "Thank you for your order!"
    When I go back to the products
    Then the cart should be empty
