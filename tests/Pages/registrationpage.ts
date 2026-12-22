import type{Page} from '@playwright/test';
import baseUtils from "../CommonUtility/BaseUtlity"

class RegistrationPage{

    page:Page;
    btnCreateAccount:string;
    txtFirstName:string;
    txtLastName:string;
    btnSubmit:string;

    constructor(page:Page){
        this.page = page;
        this.btnCreateAccount="//a[@aria-label='Create new account']"
        this.txtFirstName="(//input[@type='text'])[1]"
        this.txtLastName="(//input[@type='text'])[2]"
        this.btnSubmit="(//div[@role='button'])[4]"
    }


    async clickCreateAccount():Promise<void>{
        await baseUtils.elementClick(this.page,this.btnCreateAccount)
    }

    async enterFirstName(firstName:string):Promise<void>{
        await baseUtils.enterText(this.page,this.txtFirstName,firstName)
    }

    async enterLastName(lastName:string):Promise<void>{
        await baseUtils.enterText(this.page,this.txtLastName,lastName)
    }

    async clickSubmit():Promise<void>{
        await baseUtils.elementClick(this.page,this.btnSubmit)
    }

}

export default RegistrationPage;