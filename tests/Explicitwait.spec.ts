import test, { expect } from "@playwright/test";

test("", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("input#twotabsearchtextbox").fill("shoes")
//elementbasedwait-text
await page.locator("//div[@role=''row]",{hasText:'for woman'}).waitFor()

//elementbasedwait-timeout
//await page.locator("//div[@role=''row]").first().waitFor({timeout:1000})

//elementbasedwait-state
// await page.locator("//div[@role=''row]").first().waitFor({state:'visible'})

//elementbasedwait-selector
// await page.waitForSelector("//div[@role=''row]")
// let autosuggestion:string[]= await page.locator("//div[@role=''row]").allInnerTexts()
// console.log(autosuggestion);

})

test("pagewait-Navigation", async({page})=>{

await page.goto("https://the-internet.herokuapp.com/login")
 await page.locator("//input[@id='username']").fill("tomsmith")
 await page.locator("//input[@id='password']").fill("SuperSecretPassword!")
 await Promise.all([
     page.waitForNavigation(),
    page.locator("//button[@type='submit']").click()

 ])
 await expect(page).toHaveURL(/secure/)
})

test("pagewait-loadstate", async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//span[@id='nav-cart-count']").click()
    await page.waitForLoadState('domcontentloaded')
    // await page.waitForLoadState('load')
    // await page.waitForLoadState('networkidle')
    await expect(page).toHaveURL(/cart/)

})

test("pagewait-event", async ({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("Hello Mam")
   let [downloafFile]= await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()

    ])
    console.log(await downloafFile.path());
    
})


test("customwait", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("#nav-cart").click()
await page.waitForFunction(()=>{
    return document.readyState==='complete'
})

})

test("custom", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("input#twotabsearchtextbox").fill("shoes")
await page.waitForFunction(()=>{
    let ele=document.querySelectorAll("..s-suggestion-container")
    ele.length>1
})

let autosuggestion:string[]=await page.locator("//div[@role='row']").allInnerTexts()
console.log(autosuggestion);
})