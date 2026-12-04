import test from "@playwright/test";

test("",async ({page})=>{
await page.goto("https://demoapps.qspiders.com/ui")
await page.waitForTimeout(3000)
await page.locator("#name").click()
await page.keyboard.type("Shree")
await page.waitForTimeout(3000)

await page.locator("#email").focus()
await page.keyboard.insertText("Shree@gmail.com")
await page.waitForTimeout(3000)

//press
// await page.keyboard.press("Control+A")
// await page.keyboard.press("Control+C")
// await page.keyboard.press("Control+tab")
// await page.keyboard.press("Control+V")
// await page.waitForTimeout(3000)

// await page.keyboard.down("Tab")
// await page.keyboard.up("Tab")
// await page.keyboard.insertText("Password")

await page.keyboard.down("Control")
await page.keyboard.down("A")
await page.keyboard.up("Control")
await page.keyboard.up("A")
await page.keyboard.down("Control")
await page.keyboard.down("C")
await page.keyboard.up("Control")
await page.keyboard.up("C")
await page.keyboard.down("Tab")
await page.keyboard.up("Tab")
await page.keyboard.down("Control")
await page.keyboard.down("V")
})


test.only("Task", async ({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("#twotabsearchtextbox").focus()
await page.keyboard.press("Shift")
await page.keyboard.insertText("")
await page.waitForTimeout(5000)

})