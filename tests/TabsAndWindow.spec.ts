import test, { expect } from "@playwright/test";

//new Tabs
test("new tab", async({browser})=>{

let context1=await browser.newContext()
let parentpage=await context1.newPage()
await parentpage.goto("https://testautomationpractice.blogspot.com/")

let [childtab] =await Promise.all([
    context1.waitForEvent('page'),
    parentpage.locator("//button[text()='New Tab']").click()
])

console.log(await parentpage.title());
expect(parentpage).toHaveURL("https://testautomationpractice.blogspot.com/")
console.log(await childtab.title());
await expect(childtab).toHaveURL("https://www.pavantestingtools.com/")

})

//new Window 
test("new window", async({browser})=>{

let context=await browser.newContext()
let parentpage=await context.newPage()
await parentpage.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")

let [childwindow] =await Promise.all([
    parentpage.waitForEvent('popup'),
    parentpage.locator("//button[text()='view more']").first().click()
])

await parentpage.waitForTimeout(2000)
await expect(childwindow).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1")
})

//new tab1
test("Multiple Window",async ({browser})=>{
    let context=await browser.newContext()
    let parentpage=await context.newPage()
    await parentpage.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")
    let [childtab]= await Promise.all([

        context.waitForEvent('page'),
        parentpage.locator("//button[text()='view more']").first().click()
    ])
    let text=await childtab.locator("//h1[text()='Luxury Watch']").textContent()
    console.log(text);
    await expect(childtab.locator("//h1[text()='Luxury Watch']")).toContainText("Luxury Watch")
})

//multiple window
test("multiple window", async ({browser})=>{
let context= await browser.newContext()
let parentpage= await context.newPage()
await parentpage.goto("https://www.shoppersstack.com/products_page/70")

let [newWindow] = await Promise.all([
    parentpage.waitForEvent('popup'),
    parentpage.locator("#compare").first().click()

])
await parentpage.waitForTimeout(3000)
let allwindows= context.pages()
console.log(allwindows.length);

console.log(allwindows[0].url());
console.log(allwindows[1].url());
console.log(allwindows[2].url());
console.log(allwindows[3].url());

for(const pw of allwindows)
{
    const titleofwindow=await pw.title()
    if(titleofwindow.includes("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!"))
      {  
        await pw.setViewportSize({width:1366,height:768})
        let searchfield=pw.locator("[placeholder='Search for Products, Brands and More']").first()

        await searchfield.fill("iphone")
        await expect(searchfield).toHaveValue("iphone")
        }
}

})

//Notification
test.only("notification",async ({browser})=>{
let context= await browser.newContext(
{
    permissions:["notifications"]
}
)

let page=await context.newPage()
await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
await page.locator("#browNotButton").click()
let result= await page.evaluate(()=>{
    return Notification.requestPermission()

})
console.log(result);


})

