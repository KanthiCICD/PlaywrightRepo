Feature: Book a Flight in BlazeDemo

Scenario Outline: Flight Booking Test
Given I am on BlazeDemo
When I select the From State "<fromState>"
And I select the To State "<toState>"
Example:
| fromState | toState |
| Boston    | New York |    
|London     | Paris    |

Scenario: Flight Booking Test
Given I am on BlazeDemo
When I select the From State
And I select the To State
And I click on the Find Flights button
Then I am navigated to Choose Flights page

When I select the Choose flight button
Then I am navigated to Purchase Flight Ticket page

When I enter the details on Purchase Flight Ticket page
And I click on the Purchase Flight button
Then I am navigated to the Purchase Confirmation page

And the customer details are shown on the Confirmation page
