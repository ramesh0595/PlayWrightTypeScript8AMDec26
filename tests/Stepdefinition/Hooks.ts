import { Before, After, Status } from "@cucumber/cucumber";
import baseUtils from "../CommonUtility/BaseUtlity";

//Normal Hooks
Before(async function () {
  console.log("-------Test Execution Started----------");
  this.browser = await baseUtils.launchBrowser("chromium", false);
  this.context = await baseUtils.createContext(this.browser);
  this.page = await baseUtils.createPage(this.context);
  await baseUtils.launchURL(this.page, "https://www.facebook.com/");
});

After(async function (Scenario) {
  console.log("-------Test Execution Ended----------");
  //await this.page.screenshot({path:"tests/Screenshots/image.png"})
  //await this.page.screenshot({path:`tests/Screenshots/${Date.now()}.png`})

  //take screenhot all passed and failed scenarios
  // const scenarioName=Scenario.pickle.name.trim().replace(/[^a-zA-Z0-9]/g,"_")
  // const screenshot=await this.page.screenshot({path:`tests/Screenshots/${scenarioName}.png`,fullPage:true})
  // await this.attach(screenshot,"image/png")

  //take only failed Scenarios
  if (Scenario.result?.status === Status.FAILED) {
    const scenarioName = Scenario.pickle.name
      .trim()
      .replace(/[^a-zA-Z0-9]/g, "_");
    const screenshot = await this.page.screenshot({
      path: `tests/Screenshots/${scenarioName}.png`,
      fullPage: true,
    });
    await this.attach(screenshot, "image/png");
  }
  await baseUtils.browserClose(this.browser);
});

//Ordered Hooks
// Before({order:1},async function () {
//   console.log("-------Before Test Execution Started----------1");
// });

// After({order:2},async function () {
//   console.log("-------After Test Execution Ended----------1");
// });

// Before({order:2},async function () {
//   console.log("-------Before Test Execution Started----------2");
// });

// After({order:1},async function () {
//   console.log("-------After Test Execution Ended----------2");
// });

//Tagged Hooks
// Before({tags:"@smoke"},async function () {
//   console.log("-------Before Test Execution Started----------1");
// });

// After({tags:"@smoke"},async function () {
//   console.log("-------After Test Execution Ended----------1");
// });

// Before({tags:"@retest"},async function () {
//   console.log("-------Before Test Execution Started----------2");
// });

// After({tags:"@retest"},async function () {
//   console.log("-------After Test Execution Ended----------2");
// });

//Ordered and Tagged Hooks
// Before({tags:"@smoke",order=1},async function () {
//   console.log("-------Before Test Execution Started----------1");
// });

// After({tags:"@smoke",order=1},async function () {
//   console.log("-------After Test Execution Ended----------1");
// });

// Before({order=2},async function () {
//   console.log("-------Before Test Execution Started----------2");
// });

// After({order=2},async function () {
//   console.log("-------After Test Execution Ended----------2");
// });
