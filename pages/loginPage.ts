import {Page, Locator, expect} from "@playwright/test"

class LoginPage{

    page: Page;
    username:Locator;
    password:Locator;
    loginbutton:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.username=page.locator("[name='username']")
        this.password=page.locator("[name='password']")
        this.loginbutton=page.locator("[type='submit']")
    }

    async loginmethod(url:string,username:string,password:string)
    {
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbutton.click()
        
    }
}
export default LoginPage