@checkout
Feature: Checkout

  @negative
  Scenario Outline: Customer information is required
    Given I am ready to check out with 1 item
    When I continue with first name "<first name>", last name "<last name>" and postal code "<postal code>"
    Then I should see the error "<error>"
    And I should be on the "checkout step one" page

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
    Then I should be on the "checkout overview" page
    And the item total should equal the sum of the item prices
    And the order total should be the item total plus tax

  @e2e @positive @smoke
  Scenario: Shopper completes a purchase
    Given I am on the order overview with 2 items
    When I finish the order
    Then I should be on the "checkout complete" page
    And I should see the order confirmation "Thank you for your order!"
    When I go back to the products
    Then the cart should be empty