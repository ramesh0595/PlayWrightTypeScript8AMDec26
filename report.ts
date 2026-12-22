import reporter from "cucumber-html-reporter"


const options={
    theme:"bootstrap" as const,
    jsonFile:"reports/cucumber_report.json",
    output:"reports/custom_report.html",
    reportSuiteAsScenarios:true,
    launchReport:true,
    metadata:{
        "Tester Name":"Ramesh",
        "Environment":"QA",
        "Browser":"Chrome",
        "OS":"Windows",
        "Executed":"Local"
    }
}

reporter.generate(options)