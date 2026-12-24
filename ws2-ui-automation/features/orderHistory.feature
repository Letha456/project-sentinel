Feature: Order history
  Customers need to find their orders after paying.

  @R8
  Scenario: Order appears in the order history
    Given I am logged in with 2 apple juices at 1.99 each in my basket
    When I check out with "One Day Delivery"
    And I place the order
    Then the order should be in my order history with a total of 4.97
