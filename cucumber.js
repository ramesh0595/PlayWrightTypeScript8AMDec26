module.exports = {
  default: {
    paths: ["tests/Features/*.feature"],
    requireModule: ["ts-node/register"],
    require: ["tests/Stepdefinition/*.ts"],
    format: [
      //"progress",
      "pretty",
      "json:reports/cucumber_report.json",
      "html:reports/cucumber_report.html",
      "junit:reports/cucumber_report.xml",
      "allure-cucumberjs/reporter"
    ],
    formatOptions: {
      resultsDir: "allure-results"
    },
    dryRun: false,
    tags: "@E2E",
  },
};
