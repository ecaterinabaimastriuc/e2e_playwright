@checkout
Feature: Checkout

  @negative
  Scenario Outline: Customer information is required
    Given I am ready to check out with 1 item
    When I continue with first name "<first name>", last name "<last name>" and postal code "<postal code>"
    Then the error "<error>" should be shown
    And the "checkout step one" page should be open

    Examples:
      | first name | last name | postal code | error                          |
      |            |           |             | Error: First Name is required  |
      | John       |           |             | Error: Last Name is required   |
      | John       | Doe       |             | Error: Postal Code is required |

  @positive
  Scenario: The cart lists the items I added
    Given I am logged in as the "standard" user
    And I have 2 items in my cart
    When I open the cart
    Then the cart badge should show 2
    And the cart should list the items I added

  @e2e @positive
  Scenario: The order overview shows correct totals
    Given I am ready to check out with 2 items
    When I continue with my customer details
    Then the "checkout overview" page should be open
    And the item total should equal the sum of the item prices
    And the order total should be the item total plus tax

  @e2e @positive @smoke
  Scenario: Shopper completes a purchase
    Given I am on the order overview with 2 items
    When I finish the order
    Then the "checkout complete" page should be open
    And the order confirmation should read "Thank you for your order!"

  @e2e @positive
  Scenario: The cart is empty after an order is completed
    Given I am on the order overview with 2 items
    When I finish the order
    And I go back to the products
    Then the cart should be empty