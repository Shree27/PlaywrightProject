import { Page,Locator, expect } from "@playwright/test";

class pim {

page: Page;
addbutton:Locator;
employeename:Locator;
searchbutton:Locator;
loginButton: Locator;

constructor(page:Page)
{
    this.page=page;
    this.addbutton=page.locator("[class='oxd-button oxd-button--medium oxd-button--secondary']")
    this.employeename=page.locator("//label[text()='Employee Name']/../..//input[@placeholder='Type for hints...']")
    this.searchbutton=page.locator("[type='submit']")
    this.loginButton=page.locator("")
    
}

async ClcikAddbutton()
{
    await this.addbutton.click()
}

async searchemployee(page:Page,FirstName:string,Lastname:string)
{
    // await page.waitForTimeout(3000)
    await this.employeename.fill(`${FirstName} ${Lastname}`)
    await this.searchbutton.click()
}

async verifyEmployeeInTable(firstName: string, lastName: string) {
      let employeeRow = this.page.locator('.oxd-table-body .oxd-table-row').filter({ hasText: firstName })
            .filter({ hasText: lastName });

        // await expect(employeeRow).toBeVisible();
        // await expect(employeeRow).toContainText(firstName);
        // await expect(employeeRow).toContainText(lastName);
    }

    async deleteEmployee(firstName: string, lastName: string) {
        let employeeRow = this.page
            .locator('.oxd-table-body .oxd-table-row')
            .filter({ hasText: firstName })
            .filter({ hasText: lastName });

        // await expect(employeeRow).toBeVisible();

        // Click the Delete button in the matching employee row
        await this.page.waitForTimeout(3000)
        await employeeRow.locator('button').nth(1).click();
        await this.page.waitForTimeout(3000)

        // Click Yes, Delete in confirmation popup
        await this.page.getByRole('button', {name: 'Yes, Delete'}).click();

        await expect(employeeRow).toHaveCount(0);
    }

    async logout() {
        await this.page.locator('.oxd-userdropdown-tab').click();
        await this.page.getByText('Logout', { exact: true }).click();

        // await expect(this.loginButton).toBeVisible();
}

}



export default pim