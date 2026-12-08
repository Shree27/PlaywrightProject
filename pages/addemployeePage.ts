import { Page,Locator } from "@playwright/test";

class addemployee{

page: Page;
firstname:Locator;
lastname:Locator;
savebutton:Locator;

constructor(page:Page)
{   
    this.page=page;
    this.firstname=page.locator("[name='firstName']")
   this.lastname=page.locator("[name='lastName']")
   this.savebutton=page.locator("[class='oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space']")
}

async addemployee(page:Page,firstname:string,lastname:string)
{
    await this.firstname.fill(firstname)
    await this.lastname.fill(lastname)
    await this.savebutton.click()
    await page.waitForTimeout(8000)
}

}
export default addemployee