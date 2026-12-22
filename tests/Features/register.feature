@register @E2E
Feature: To validate the login functionallity of facebook application

Background:
  Given The user should be in facebook page

@regression
Scenario: Register Invalid-To validate the registration functionallity

When The user has to click the create new account button
And The user has to fill the firstName,lastName and other details
And The user has to click the submit button
Then The user should be get successfully Registered message

@retest @regression
Scenario: Register Valid-To validate the registration functionallity

When The user has to click the create new account button
And The user has to fill the firstName,lastName and other details
And The user has to click the submit button
Then The user should be get successfully Registered message

