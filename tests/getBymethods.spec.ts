import test from "@playwright/test";

test("getByLabel", async ({page})=>{

await page.goto("https://demowebshop.tricentis.com/")
await page.getByRole("link", {name:"Log in"}).click()
await page.getByLabel("Email:").fill("Shree")
await page.getByLabel("Password:").fill("Shree@123")
await page.waitForTimeout(3000)
})

test("getByPlaceHolder", async ({page})=>{
await page.goto("https://www.amazon.in/")
await page.getByPlaceholder("Search Amazon.in").fill("Mobiles")
await page.waitForTimeout(3000)
})

test("getByTitle", async ({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByTitle("Show details for 14.1-inch Laptop").first().click()
await page.waitForTimeout(3000)
})

test.only("getBytestId", async ({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByTestId("username").fill("Shree")
await page.waitForTimeout(3000)
})