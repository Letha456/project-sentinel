@R1
Feature: Login
  Customers need to get into their account, and nobody else should.

  Scenario: Registered customer logs in
    Given I am a registered customer
    When I log in with the correct password
    Then I should be logged in

  Scenario: Wrong password is refused
    Given I am a registered customer
    When I log in with the wrong password
    Then I should see that my login details are wrong
