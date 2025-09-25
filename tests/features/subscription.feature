Feature: Subscription flow

Scenario Outline: New User SignIn

# Given I navigate to the homepage
# When I open the new subscription page and provide name "<name>", email "<email>", and password "<password>"
# Then I should be registered as new user.

Examples:
|name| Email| Password|
|alice|alice+67346875@mail.com|Pass@123|
|alicfee|alice+67346r75@mail.com|Pasfds@123|