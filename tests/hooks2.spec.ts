import test, { expect } from "@playwright/test";

test.beforeEach(async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.locator("#login-button").click()

})

test.afterEach(async({page})=>{
await page.getByRole('button', {name:'Open Menu'}).click()
await page.getByTestId('logout-sidebar-link').click()
})

test("testcase1",async({page})=>{
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
await page.locator("#add-to-cart-sauce-labs-backpack").click()
await page.locator(".shopping_cart_link").click()
await page.locator("#checkout").click()
await page.locator("#first-name").fill("shree")
await page.locator("#last-name").fill("Sant")
await page.locator("#postal-code").fill("4110058")
await page.locator("#continue").click()
await page.locator("#finish").click()
await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")
})

test("testcase2", async({page})=>{
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await page.locator(".product_sort_container").selectOption({label:'Price (low to high)'})
    await page.locator(".btn_inventory").first().click()
})