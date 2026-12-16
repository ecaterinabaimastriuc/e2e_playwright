@a11y @keyboard
Feature: Keyboard navigation

  The store must be usable without a mouse.

  @positive
  Scenario: The first Tab press focuses the username
    Given the user is on the login page
    When the user presses "Tab"
    Then the "username" should be focused

  @positive
  Scenario Outline: Tab moves focus from the <from> to the <to>
    Given the user is on the login page
    And the user tabs to the "<from>"
    When the user presses "Tab"
    Then the "<to>" should be focused

    Examples:
      | from     | to           |
      | username | password     |
      | password | login button |

  @positive
  Scenario: Pressing Enter in the password field submits the login form
    Given the user is on the login page
    When the user tabs to the "username"
    And the user types the username of the "standard user"
    And the user presses "Tab"
    And the user types the password
    And the user presses "Enter"
    Then the "inventory" page should be open

  @positive
  Scenario: Tab moves through the inventory page in a logical order
    Given the "standard user" is logged in
    When the user tabs to the "menu button"
    Then the next tab stops should be the sort dropdown, then the add to cart buttons of the first 3 products

  @positive
  Scenario: The menu can be opened with the keyboard
    Given the "standard user" is logged in
    When the user tabs to the "menu button"
    And the user presses "Enter"
    Then the menu should be open
    And the first menu item should be focused

  @positive
  Scenario: The menu can be closed with Escape
    Given the "standard user" is logged in
    And the user has opened the menu using the keyboard
    When the user presses "Escape"
    Then the menu should be closed

  @positive
  Scenario Outline: A product can be added to the cart with the <key> key
    Given the "standard user" is logged in
    When the user tabs to the add to cart button of the first product
    And the user presses "<key>"
    Then the cart badge should show 1

    Examples:
      | key   |
      | Enter |
      | Space |

  @e2e @positive
  Scenario: Customer details can be entered using only the keyboard
    Given the "standard user" is logged in
    And the user has 1 item in the cart
    And the user opens the cart
    When the user tabs to the "checkout button"
    And the user presses "Enter"
    And the user fills the checkout form using the keyboard
    And the user tabs to the "continue button"
    And the user presses "Enter"
    Then the "checkout overview" page should be open

  @e2e @positive
  Scenario: An order can be finished using only the keyboard
    Given the user is on the order overview with 1 item
    When the user tabs to the "finish button"
    And the user presses "Enter"
    Then the "checkout complete" page should be open
    And the order confirmation should read "Thank you for your order!"

  # Known gaps in saucedemo. @fail expects the scenario to fail and reports it
  # as a failure once the application is fixed, so the tag can then be removed.
  @negative @fail
  Scenario: The cart can be opened with the keyboard
    Given the "standard user" is logged in
    When the user tabs to the "cart link"
    And the user presses "Enter"
    Then the "cart" page should be open

  @negative @fail
  Scenario: Pressing Enter in the checkout form continues to the overview
    Given the user is ready to check out with 1 item
    When the user fills the checkout form using the keyboard
    And the user presses "Enter"
    Then the "checkout overview" page should be open

  @negative @fail
  Scenario Outline: Focus is visible on the login <element>
    Given the user is on the login page
    When the user tabs to the "<element>"
    Then the "<element>" should show a visible focus indicator

    Examples:
      | element      |
      | username     |
      | password     |
      | login button |

  @negative @fail
  Scenario Outline: Focus is visible on the inventory <element>
    Given the "standard user" is logged in
    When the user tabs to the "<element>"
    Then the "<element>" should show a visible focus indicator

    Examples:
      | element                      |
      | menu button                  |
      | sort dropdown                |
      | add to cart: first product   |

  @negative @fail
  Scenario: Focus is visible on the cart's checkout button
    Given the "standard user" is logged in
    And the user has 1 item in the cart
    And the user opens the cart
    When the user tabs to the "checkout button"
    Then the "checkout button" should show a visible focus indicator

  @negative @fail
  Scenario: Focus is visible on the checkout form fields
    Given the user is ready to check out with 1 item
    When the user tabs to the "first name"
    Then the "first name" should show a visible focus indicator
