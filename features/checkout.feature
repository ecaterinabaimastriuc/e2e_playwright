@checkout
Feature: Checkout

  @negative
  Scenario Outline: Customer information is required
    Given the user is ready to check out with 1 item
    When the user continues with first name "<first name>", last name "<last name>" and postal code "<postal code>"
    Then the error "<error>" should be shown
    And the "checkout step one" page should be open

    Examples:
      | first name | last name | postal code | error                          |
      |            |           |             | Error: First Name is required  |
      | John       |           |             | Error: Last Name is required   |
      | John       | Doe       |             | Error: Postal Code is required |

  @positive
  Scenario: The cart lists the items the user added
    Given the "standard user" is logged in
    And the user has 2 items in the cart
    When the user opens the cart
    Then the cart badge should show 2
    And the cart should list the items the user added

  @e2e @positive
  Scenario: The order overview shows correct totals
    Given the user is ready to check out with 2 items
    When the user continues with their customer details
    Then the "checkout overview" page should be open
    And the item total should equal the sum of the item prices
    And the order total should be the item total plus tax

  @e2e @positive @smoke
  Scenario: Shopper completes a purchase
    Given the user is on the order overview with 2 items
    When the user finishes the order
    Then the "checkout complete" page should be open
    And the order confirmation should read "Thank you for your order!"

  @e2e @positive
  Scenario: The cart is empty after an order is completed
    Given the user is on the order overview with 2 items
    When the user finishes the order
    And the user goes back to the products
    Then the cart should be empty