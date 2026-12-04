import{test} from "@playwright/test"
import LoginPage from "../Page/loginPage"
import data from "../testData/singledata.json"

test("login+pom", async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
let loginPage =new LoginPage(page)
await loginPage.username.fill("student")
await loginPage.password.fill("Password123")
await loginPage.loginbutton.click()


})

test("login+pommethod", async({page})=>{

    let loginpage=new LoginPage(page)
    await loginpage.loginmethod("https://practicetestautomation.com/practice-test-login/","student","Password123")

})

test.only("login+pommethod+ddt", async({page})=>{
let loginpage =new LoginPage(page)
let Url=data.url
let Username=data.username
let Password=data.password

await loginpage.loginmethod(Url,Username,Password)
})