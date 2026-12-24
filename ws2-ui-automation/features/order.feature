Feature: Checkout
  Customers need to pay the right amount and know that their order was placed.

  Background:
    Given I am logged in with 2 apple juices at 1.99 each in my basket

  @R4
  Scenario: Customer completes an order
    When I check out with "One Day Delivery"
    And I place the order
    Then I should see an order confirmation

  @R6
  Scenario: Customer is charged for the products plus delivery
    When I check out with "One Day Delivery"
    Then the products should cost 3.98
    And the delivery should cost 0.99
    And the total should be 4.97

  @R7
  Scenario: Invalid coupon gives no discount
    When I check out with "One Day Delivery" and the coupon "NOTREAL123"
    Then I should see that the coupon is invalid
    And I should get no discount
