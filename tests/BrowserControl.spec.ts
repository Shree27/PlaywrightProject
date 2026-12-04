import{test} from "@playwright/test"
test.skip("browserControls",async({page})=>{

await page.goto("https://www.flipkart.com/")
let size=page.viewportSize()
console.log(size);
await page.setViewportSize({width:800,height:500});
await page.waitForTimeout(3000)
let size1=page.viewportSize();
console.log(size1);
let titleofapp:string=await page.title();
let urlofapp:string=page.url();
console.log(titleofapp);
console.log(urlofapp);
})

test("context",async ({browser})=>{
const context1=await browser.newContext();
const page1=await context1.newPage();
await page1.goto("https://www.facebook.com/")
console.log(await context1.cookies());
await page1.waitForTimeout(3000)

const context2=await browser.newContext();
const page2=await context2.newPage();
await page2.goto("https://demowebshop.tricentis.com/")
console.log(context2.cookies);
await page2.waitForTimeout(3000)

})


