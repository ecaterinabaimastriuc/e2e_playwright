@a11y @keyboard
Feature: Keyboard navigation

  The store must be usable without a mouse.

  @positive
  Scenario: The first Tab press focuses the username
    Given I am on the login page
    When I press "Tab"
    Then the "username" should be focused

  @positive
  Scenario Outline: Tab moves focus from the <from> to the <to>
    Given I am on the login page
    And I tab to the "<from>"
    When I press "Tab"
    Then the "<to>" should be focused

    Examples:
      | from     | to           |
      | username | password     |
      | password | login button |

  @positive
  Scenario: Pressing Enter in the password field submits the login form
    Given I am on the login page
    When I tab to the "username"
    And I type the "standard" username
    And I press "Tab"
    And I type the password
    And I press "Enter"
    Then the "inventory" page should be open

  @positive
  Scenario: Tab moves through the inventory page in a logical order
    Given I am logged in as the "standard" user
    When I tab to the "menu button"
    Then the next tab stops should be the sort dropdown, then the add to cart buttons of the first 3 products

  @positive
  Scenario: The menu can be opened with the keyboard
    Given I am logged in as the "standard" user
    When I tab to the "menu button"
    And I press "Enter"
    Then the menu should be open
    And the first menu item should be focused

  @positive
  Scenario: The menu can be closed with Escape
    Given I am logged in as the "standard" user
    And I have opened the menu using the keyboard
    When I press "Escape"
    Then the menu should be closed

  @positive
  Scenario Outline: A product can be added to the cart with the <key> key
    Given I am logged in as the "standard" user
    When I tab to the add to cart button of the first product
    And I press "<key>"
    Then the cart badge should show 1

    Examples:
      | key   |
      | Enter |
      | Space |

  @e2e @positive
  Scenario: Customer details can be entered using only the keyboard
    Given I am logged in as the "standard" user
    And I have 1 item in my cart
    And I open the cart
    When I tab to the "checkout button"
    And I press "Enter"
    And I fill the checkout form using the keyboard
    And I tab to the "continue button"
    And I press "Enter"
    Then the "checkout overview" page should be open

  @e2e @positive
  Scenario: An order can be finished using only the keyboard
    Given I am on the order overview with 1 item
    When I tab to the "finish button"
    And I press "Enter"
    Then the "checkout complete" page should be open
    And the order confirmation should read "Thank you for your order!"

  # Known gaps in saucedemo. @fail expects the scenario to fail and reports it
  # as a failure once the application is fixed, so the tag can then be removed.
  @negative @fail
  Scenario: The cart can be opened with the keyboard
    Given I am logged in as the "standard" user
    When I tab to the "cart link"
    And I press "Enter"
    Then the "cart" page should be open

  @negative @fail
  Scenario: Pressing Enter in the checkout form continues to the overview
    Given I am ready to check out with 1 item
    When I fill the checkout form using the keyboard
    And I press "Enter"
    Then the "checkout overview" page should be open

  @negative @fail
  Scenario Outline: Focus is visible on the login <element>
    Given I am on the login page
    When I tab to the "<element>"
    Then the "<element>" should show a visible focus indicator

    Examples:
      | element      |
      | username     |
      | password     |
      | login button |

  @negative @fail
  Scenario Outline: Focus is visible on the inventory <element>
    Given I am logged in as the "standard" user
    When I tab to the "<element>"
    Then the "<element>" should show a visible focus indicator

    Examples:
      | element                      |
      | menu button                  |
      | sort dropdown                |
      | add to cart: first product   |

  @negative @fail
  Scenario: Focus is visible on the cart's checkout button
    Given I am logged in as the "standard" user
    And I have 1 item in my cart
    And I open the cart
    When I tab to the "checkout button"
    Then the "checkout button" should show a visible focus indicator

  @negative @fail
  Scenario: Focus is visible on the checkout form fields
    Given I am ready to check out with 1 item
    When I tab to the "first name"
    Then the "first name" should show a visible focus indicator
