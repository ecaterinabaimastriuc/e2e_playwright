@a11y @keyboard
Feature: Keyboard navigation

  The store must be usable without a mouse.

  @positive
  Scenario: Tab moves through the login form in order
    Given I am on the login page
    When I press "Tab"
    Then the "username" should be focused
    When I press "Tab"
    Then the "password" should be focused
    When I press "Tab"
    Then the "login button" should be focused

  @positive
  Scenario: Pressing Enter in the password field submits the login form
    Given I am on the login page
    When I tab to the "username"
    And I type the "standard" username
    And I press "Tab"
    And I type the password
    And I press "Enter"
    Then I should be on the "inventory" page

  @positive
  Scenario: Tab moves through the inventory page in a logical order
    Given I am logged in as the "standard" user
    When I tab to the "menu button"
    Then the next tab stops should include, in order:
      | sort dropdown                         |
      | add to cart: Sauce Labs Backpack      |
      | add to cart: Sauce Labs Bike Light    |
      | add to cart: Sauce Labs Bolt T-Shirt  |

  @positive
  Scenario: The menu can be opened and closed with the keyboard
    Given I am logged in as the "standard" user
    When I tab to the "menu button"
    And I press "Enter"
    Then the menu should be open
    And the first menu item should be focused
    When I press "Escape"
    Then the menu should be closed

  @positive
  Scenario Outline: A product can be added to the cart with the <key> key
    Given I am logged in as the "standard" user
    When I tab to the add to cart button of "Sauce Labs Backpack"
    And I press "<key>"
    Then the cart badge should show 1

    Examples:
      | key   |
      | Enter |
      | Space |

  @e2e @positive
  Scenario: The checkout can be completed using only the keyboard
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    And I open the cart
    When I tab to the "checkout button"
    And I press "Enter"
    And I tab to the "first name"
    And I type "John"
    And I press "Tab"
    And I type "Doe"
    And I press "Tab"
    And I type "12345"
    And I tab to the "continue button"
    And I press "Enter"
    Then I should be on the "checkout overview" page
    When I tab to the "finish button"
    And I press "Enter"
    Then I should be on the "checkout complete" page
    And I should see the order confirmation "Thank you for your order!"

  # Known gaps in saucedemo. @fail expects the scenario to fail and reports it
  # as a failure once the application is fixed, so the tag can then be removed.
  @negative @fail
  Scenario: The cart can be opened with the keyboard
    Given I am logged in as the "standard" user
    When I tab to the "cart link"
    And I press "Enter"
    Then I should be on the "cart" page

  @negative @fail
  Scenario: Pressing Enter in the checkout form continues to the overview
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    And I open the cart
    And I proceed to checkout
    When I tab to the "first name"
    And I type "John"
    And I press "Tab"
    And I type "Doe"
    And I press "Tab"
    And I type "12345"
    And I press "Enter"
    Then I should be on the "checkout overview" page

  @negative @fail
  Scenario Outline: The <element> shows a visible focus indicator
    Given I am on the login page
    When I tab to the "<element>"
    Then the "<element>" should show a visible focus indicator

    Examples:
      | element      |
      | username     |
      | password     |
      | login button |

  @negative @fail
  Scenario Outline: The <element> shows a visible focus indicator after login
    Given I am logged in as the "standard" user
    When I tab to the "<element>"
    Then the "<element>" should show a visible focus indicator

    Examples:
      | element                           |
      | menu button                       |
      | sort dropdown                     |
      | add to cart: Sauce Labs Backpack  |

  @negative @fail
  Scenario: The checkout button shows a visible focus indicator
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    And I open the cart
    When I tab to the "checkout button"
    Then the "checkout button" should show a visible focus indicator

  @negative @fail
  Scenario: The checkout form fields show a visible focus indicator
    Given I am logged in as the "standard" user
    And I have "Sauce Labs Backpack" in my cart
    And I open the cart
    And I proceed to checkout
    When I tab to the "first name"
    Then the "first name" should show a visible focus indicator
