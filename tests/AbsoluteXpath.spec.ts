import test from "@playwright/test";

test("Absolutexpath",async({page})=>{
await page.goto("file:///C:/Users/Manish/Desktop/RegistrationPage.html")
await page.locator('xpath=/html/body/from/input[1]').fill("Shree")
await page.waitForTimeout(2000)
})

