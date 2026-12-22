import type{Page} from '@playwright/test';
import baseUtils from "../CommonUtility/BaseUtlity"

class LoginPage{
    page:Page;
    txtUserName:string;
    txtPassword:string;
    btnLogin:string;

    constructor(page:Page){
        this.page = page;
        this.txtUserName = "//input[@name='email']";
        this.txtPassword = "//input[@name='pass']";
        this.btnLogin = "//div[@aria-label='Log in']";
    }

    async enterUserName(userName:string):Promise<void>{
          await baseUtils.enterText(this.page,this.txtUserName,userName)
    }

    async enterPassword(password:string):Promise<void>{
          await baseUtils.enterText(this.page,this.txtPassword,password)
    }

    async clickLoginButton():Promise<void>{
          await baseUtils.elementClick(this.page,this.btnLogin)
    }

}

export default LoginPage;