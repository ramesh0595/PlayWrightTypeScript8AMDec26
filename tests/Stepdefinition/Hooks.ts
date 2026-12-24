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

  console.log("-------Test Execution Ended----------");
  await this.page.screenshot({ path: "tests/Screenshots/image.png" });
  await this.page.screenshot({ path: `tests/Screenshots/${Date.now()}.png` });

  //take screenhot all passed and failed scenarios
  const scenarioName = Scenario.pickle.name
    .trim()
    .replace(/[^a-zA-Z0-9]/g, "_");
  const screenshot = await this.page.screenshot({
    path: `tests/Screenshots/${scenarioName}.png`,
    fullPage: true,
  });
  await this.attach(screenshot, "image/png");
});
