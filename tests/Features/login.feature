@login @E2E
Feature: To validate the login functionallity of facebook application

Background:
  Given The user should be in facebook page

@smoke @regression
Scenario: Login Invalid-To validate the login functionallity with Invalid Credentials

When The user has to fill the username "ramesh@gmail.com" and password "123456789"
And The user has to click the login button
Then The user should be navigated to Invalid login page

@sanity @regression
Scenario: Login Valid-To validate the login functionallity with valid Credentials

When The user has to fill the username "kumar@gmail.com" and password "436626522"
And The user has to click the login button
Then The user should be navigated to Invalid login page


