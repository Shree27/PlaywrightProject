import{test, expect} from "@playwright/test"
import LoginPage from "../../pages/loginPage"
import dashboard from "../../pages/dashboardPage"
import pim from "../../pages/pimPage"
import addemployee from "../../pages/addemployeePage"

import loginData from "../../testData/loginData.json"
import employeeData from "../../testData/employeeData.json"

test("Login|add|search|verify|delete", async ({page})=>{

let loginpage= new LoginPage(page)
let Url=loginData.url
let Username=loginData.username
let Password=loginData.password
let Assertion=loginData.assertion
await loginpage.loginmethod(Url,Username,Password)
// await page.waitForTimeout(8000) 
await expect(page).toHaveURL(Assertion)

let dashb=new dashboard(page)
dashb.pimclick()
 await page.waitForTimeout(5000) 
await expect(page).toHaveURL(/viewEmployeeList/)

let Pim=new pim(page)
Pim.ClcikAddbutton()
await page.waitForTimeout(5000) 

let FirstName=employeeData.firstname
let LastName=employeeData.lastname
let addemploye=new addemployee(page)
addemploye.addemployee(page,FirstName,LastName)
await page.waitForTimeout(5000) 
await expect(page).toHaveURL(/viewPersonalDetails/)
 await page.waitForTimeout(5000) 
// await expect(page.locator("//h6[text()='Personal Details']")).toHaveText("Personal Details")


dashb.pimclick()
await page.waitForLoadState('load')
await expect(page).toHaveURL(/viewEmployeeList/)

// await page.waitForLoadState('load')

Pim.searchemployee(page,FirstName,LastName)
// await page.waitForTimeout(5000) 


await Pim.verifyEmployeeInTable(FirstName,LastName);

                // Step 13: Delete employee
                await Pim.deleteEmployee(FirstName,LastName);

                // Step 14: Logout
                await Pim.logout();


})