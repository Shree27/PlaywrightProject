import {test} from "@playwright/test"
//page

test("PageFixture", async({page})=>{

await page.goto("https://demowebshop.tricentis.com/")
await page.waitForTimeout(2000)
await page.goto("https://www.instagram.com/")
await page.waitForTimeout(2000)
})

// browser
test("BrowserFixture",async({browser})=>{
let context1=await browser.newContext()
let page1=await context1.newPage()
await page1.goto("https://demowebshop.tricentis.com/")


})