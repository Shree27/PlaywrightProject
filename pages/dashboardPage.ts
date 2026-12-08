import {Page,Locator} from "@playwright/test"

class dashboard {

    page: Page;
    pim:Locator;
    leave:Locator;
    admin:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.pim=page.locator("//span[text()='PIM']")
        this.leave=page.locator("//span[text()='Leave']")
        this.admin=page.locator("//span[text()='Admin']")
    }

    async pimclick()
    {
        await this.pim.click()
        
        
    }
    async leaveclick()
    {
        await this.leave.click()
        
    }

    async adminclick()
        {
            await this.admin.click()
            
        }

}
export default dashboard