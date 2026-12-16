@responsive
Feature: Responsive pages

  Every page must stay usable on the screens shoppers use. A usable screen does not
  scroll sideways, keeps its controls inside the screen and lets the shopper reach the main action.

  @positive
  Scenario Outline: The <page> screen fits the device
    Given the user is viewing the "<page>" screen
    Then the screen should be usable

    Examples:
      | page                 |
      | login                |
      | login error          |
      | inventory            |
      | product details      |
      | cart                 |
      | checkout information |
      | checkout error       |
      | checkout overview    |
      | checkout complete    |

  # WCAG 1.4.10: content must reflow at 320 pixels wide, as at 400% zoom on a 1280 pixel screen.
  @positive @reflow
  Scenario Outline: The <page> screen reflows on a small phone
    Given the user uses a "small phone" screen
    And the user is viewing the "<page>" screen
    Then the screen should be usable

    Examples:
      | page                 |
      | login                |
      | login error          |
      | inventory            |
      | product details      |
      | cart                 |
      | checkout information |
      | checkout error       |
      | checkout overview    |
      | checkout complete    |

  @positive @resize
  Scenario Outline: The <page> screen fits a <screen> screen
    Given the user uses a "<screen>" screen
    And the user is viewing the "<page>" screen
    Then the screen should be usable

    Examples:
      | screen             | page                 |
      | tablet             | inventory            |
      | tablet             | cart                 |
      | tablet             | checkout information |
      | phone in landscape | inventory            |
      | phone in landscape | cart                 |
      | phone in landscape | checkout information |

  # WCAG 2.2 SC 2.5.8: targets are at least 24 by 24 pixels, or are spaced so that a 24 pixel circle
  # centred on them touches no other target.
  @mobile @positive
  Scenario Outline: The <page> screen has tap targets of a usable size
    Given the user is viewing the "<page>" screen
    Then every button and field should meet the minimum tap target size

    Examples:
      | page                 |
      | login                |
      | inventory            |
      | cart                 |
      | checkout information |
      | checkout overview    |
