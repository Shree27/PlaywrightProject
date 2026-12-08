import{test,expect} from "@playwright/test";

// test("NavigateToSauce",async ({page})=>{
// await page.goto("https://www.saucedemo.com/");
// await page.locator("//input[@placeholder='Username']").fill("standard_user");
// await page.locator("//input[@placeholder='Password']").fill("secret_sauce");
// await page.locator("//input[@type='submit']").click();
// await expect(page.getByText('Products', { exact: true })).toBeVisible();
// console.log('Products page displayed successfully!');
// await page.waitForTimeout(4000)
// })

// test.only("Browser Fixture",async ({browser})=>{
//     let context1 =await browser.newContext()
//     let page1=await context1.newPage()
//     await page1.goto("https://www.amazon.in/")
//     await page1.waitForTimeout(3000)
    
//     let context2 =await browser.newContext()
//     let page2=await context1.newPage()
//     await page2.goto("https://www.instagram.com/")
//     await page2.waitForTimeout(3000)
// })

// test("Context Fixture",async ({context})=>{
   
//     let page1=await context.newPage()
//     await page1.goto("https://www.amazon.in/")
//     await page1.waitForTimeout(3000)
    
   
//     let page2=await context.newPage()
//     await page2.goto("https://www.instagram.com/")
//     await page2.waitForTimeout(3000)
// })

test("Varify the Url", async({page})=>{

await page.goto("https://www.amazon.in/")
await page.waitForTimeout(3000)
await page.locator("#nav-cart-count").click()
await expect(page).toHaveURL("https://www.amazon.in/gp/cart/view.html?ref_=nav_cart")
await page.waitForTimeout(3000)
})

test("toBeVisible", async({page})=>{
await page.goto("https://www.shoppersstack.com/products_page/107")
await expect(page.locator("//h2[text()='peterengland']")).toBeVisible()
await page.waitForTimeout(3000)
})

test.only("",async ({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("[name='username']").fill("Admin")
await page.locator("[name='password']").fill("admin123")
await page.locator("[type='submit']").click()
await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
await page.locator("//span[text()='PIM']").click()
await page.waitForTimeout(3000) 
await page.locator("//label[text()='Employee Name']/../..//input").fill("Laxmi Sagar")
await page.locator("[type='submit']").click()

})