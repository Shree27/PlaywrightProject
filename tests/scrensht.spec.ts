import test from "@playwright/test";

test("screenshot", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let timestamp=Date.now()
await page.screenshot({path:'screenshot/demo'+timestamp+'.png' , fullPage:true})
    let logo=page.getByAltText("Tricentis Demo Web Shop")
    logo.screenshot({path:'screenshot/logo'+timestamp+'.png'})
})