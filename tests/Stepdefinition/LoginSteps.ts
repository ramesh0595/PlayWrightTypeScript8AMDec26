import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { type Browser, type BrowserContext, type Page } from "@playwright/test";
import * as assert from "node:assert";
import baseUtils from "../CommonUtility/BaseUtlity";
import LoginPage from "../Pages/loginpage";
import RegistrationPage from "../Pages/registrationpage";

let browser: Browser;
let context: BrowserContext;
let page: Page;
let login: LoginPage;
let registration: RegistrationPage;

When(
  "The user has to fill the username {string} and password {string}",
  async function (user: string, pass: string) {
    login = new LoginPage(this.page);
    await login.enterUserName(user);
    await login.enterPassword(pass);
  },
);

When("The user has to click the login button", async function () {
 await login.clickLoginButton();
});

Then("The user should be navigated to Invalid login page", async function () {
  const currentURl: string = await baseUtils.getPageURL(this.page);
  assert.ok(currentURl.includes("Facebook"), "User is Not a FaceBook");
  console.log("-------User in Invalid Login Page----------");
  
});

Given("The user should be in facebook page", async function () {
  console.log("-----------Browser Launch Maintained in Hooks file---------")
});

When("The user has to click the create new account button", async function () {
  registration = new RegistrationPage(this.page);
  await registration.clickCreateAccount();
});

When(
  "The user has to fill the firstName,lastName and other details",
  async function () {
    await registration.enterFirstName("Ramesh");
    await registration.enterLastName("Kumar");
  },
);

When("The user has to click the submit button", async function () {
 await registration.clickSubmit();
});

Then(
  "The user should be get successfully Registered message",
  async function () {
    console.log("-------User Registered Successfully----------");
    
  },
);
