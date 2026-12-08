import test from "@playwright/test";

test("XpathByAttribute",async({page})=>{
   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
   await page.locator("//input[@placeholder='Username']").fill('Admin')
   await page.locator("//input[@placeholder='Password']").fill('admin123')
   await page.locator("//button[@type='submit']").click()
   await page.waitForTimeout(3000)

})

test("xpathByContains",async({page})=>{

await page.goto("https://www.amazon.in/")
await page.locator("//input[@id='twotabsearchtextbox']").fill("Mobile")
await page.locator("//input[@id='nav-search-submit-button']").click()
await page.locator("//span[contains(text(),'Samsung Galaxy S25 Ultra 5G AI Smartphone (Titanium Silverblue, 12GB RAM, 256GB Storage')]").first().click()
await page.waitForTimeout(4000)
})

test("xpathBySurrounding",async({page})=>{

await page.goto("https://demowebshop.tricentis.com/gift-cards")
await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@type='button']").click();
await page.waitForTimeout(4000)
})


test("xpathBySurroundingg",async({page})=>{
await page.goto("https://www.easemytrip.com/")
await page.locator("//input[@id='ddate']").click();
await page.waitForTimeout(4000)
await page.locator("//div[text()='Oct 2026']/../..//li[text()='23']").click();
await page.waitForTimeout(4000)
})

test("xpathByStart-With",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[@id='twotabsearchtextbox']").fill("Mobile");
await page.waitForTimeout(4000)
await page.locator("//input[@id='nav-search-submit-button']").click();
await page.locator("//span[starts-with(text(),'Video Con')]").click();
await page.waitForTimeout(4000)
})

test("xpathByindex",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
//await page.locator("(//input[@value='Add to cart'])[5]").click()
// await page.locator("(//input[@value='Add to cart'])[last()]").click()
// await page.locator("(//input[@value='Add to cart'])[position()=4]").click()
// await page.locator("//a[normalize-space(text())='Books'])[1]").click()
await page.waitForTimeout(4000)
})

test.only("xpathByAxes",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("//a[text()='14.1-inch Laptop']/ancestor::div[@class='details']//input[@value='Add to cart']").click()
await page.waitForTimeout(4000)
})
