import {chromium,firefox,webkit,type Browser,type BrowserContext,type Page} from '@playwright/test'

class BaseClass{

async chromeBrowser(headless:boolean=false):Promise<Browser>{
      return await chromium.launch({headless})
}

async firefoxBrowser(headless:boolean=false):Promise<Browser>{
      return await firefox.launch({headless})
}

async webkitBrowser(headless:boolean=false):Promise<Browser>{
      return await webkit.launch({headless})
}

async launchBrowser(browserType:"chromium"|"firefox"|"webkit",headless:boolean=false):Promise<Browser>{
    switch(browserType){
        case "chromium":
            return await this.chromeBrowser(headless)
        case "firefox":
            return await this.firefoxBrowser(headless)
        case "webkit":
            return await this.webkitBrowser(headless)
        default:
            throw new Error(`Unsupported browser type: ${browserType}`)
    }
}

async createContext(browser:Browser):Promise<BrowserContext>{
     return await browser.newContext();
}

async createPage(context:BrowserContext):Promise<Page>{
     return await context.newPage()
}

async launchURL(page:Page,url:string):Promise<void>{
    await page.goto(url,{waitUntil:'domcontentloaded'})
}

async getPageURL(page:Page):Promise<string>{
     return page.url()
}

async getPageTitle(page:Page):Promise<string>{
     return await page.title()
}

async enterText(page:Page,locator:string,text:string):Promise<void>{
   await page.fill(locator,text);
}

async elementClick(page:Page,locator:string):Promise<void>{
   await page.click(locator)
}

async getText(page:Page,locator:string):Promise<string | null>{
     return await page.textContent(locator)
}

async getInputValue(page:Page,locator:string):Promise<string | null>{
     return await page.inputValue(locator)
}

async moveToElement(page:Page,locator:string):Promise<void>{
     await page.hover(locator)
}

async dragAndDrop(page:Page,sourceLocator:string,targetLocator:string):Promise<void>{
     await page.locator(sourceLocator).dragTo(page.locator(targetLocator));
}

async rightClick(page:Page,locator:string):Promise<void>{
     await page.click(locator,{button:'right'})
}

async selectByIndex(page:Page,locator:string,indexPosition:number):Promise<void>{
     await page.selectOption(locator,{index:indexPosition})
}

async selectByValue(page:Page,locator:string,optionValue:string):Promise<void>{
     await page.selectOption(locator,{value:optionValue})
}

async selectByLabel(page:Page,locator:string,labelText:string):Promise<void>{
     await page.selectOption(locator,{label:labelText})          
}

async pageClose(page:Page):Promise<void>{
     await page.close()
}

async browserClose(browser:Browser):Promise<void>{
     await browser.close()
}

}

const baseUtils=new BaseClass();

export default baseUtils;