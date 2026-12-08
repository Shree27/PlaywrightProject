# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Practice.spec.ts >> 
- Location: tests\Practice.spec.ts:52:6

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('//label[text()=\'Employee Name\']/../..//input')

```

# Test source

```ts
  1  | import{test,expect} from "@playwright/test";
  2  | 
  3  | // test("NavigateToSauce",async ({page})=>{
  4  | // await page.goto("https://www.saucedemo.com/");
  5  | // await page.locator("//input[@placeholder='Username']").fill("standard_user");
  6  | // await page.locator("//input[@placeholder='Password']").fill("secret_sauce");
  7  | // await page.locator("//input[@type='submit']").click();
  8  | // await expect(page.getByText('Products', { exact: true })).toBeVisible();
  9  | // console.log('Products page displayed successfully!');
  10 | // await page.waitForTimeout(4000)
  11 | // })
  12 | 
  13 | // test.only("Browser Fixture",async ({browser})=>{
  14 | //     let context1 =await browser.newContext()
  15 | //     let page1=await context1.newPage()
  16 | //     await page1.goto("https://www.amazon.in/")
  17 | //     await page1.waitForTimeout(3000)
  18 |     
  19 | //     let context2 =await browser.newContext()
  20 | //     let page2=await context1.newPage()
  21 | //     await page2.goto("https://www.instagram.com/")
  22 | //     await page2.waitForTimeout(3000)
  23 | // })
  24 | 
  25 | // test("Context Fixture",async ({context})=>{
  26 |    
  27 | //     let page1=await context.newPage()
  28 | //     await page1.goto("https://www.amazon.in/")
  29 | //     await page1.waitForTimeout(3000)
  30 |     
  31 |    
  32 | //     let page2=await context.newPage()
  33 | //     await page2.goto("https://www.instagram.com/")
  34 | //     await page2.waitForTimeout(3000)
  35 | // })
  36 | 
  37 | test("Varify the Url", async({page})=>{
  38 | 
  39 | await page.goto("https://www.amazon.in/")
  40 | await page.waitForTimeout(3000)
  41 | await page.locator("#nav-cart-count").click()
  42 | await expect(page).toHaveURL("https://www.amazon.in/gp/cart/view.html?ref_=nav_cart")
  43 | await page.waitForTimeout(3000)
  44 | })
  45 | 
  46 | test("toBeVisible", async({page})=>{
  47 | await page.goto("https://www.shoppersstack.com/products_page/107")
  48 | await expect(page.locator("//h2[text()='peterengland']")).toBeVisible()
  49 | await page.waitForTimeout(3000)
  50 | })
  51 | 
  52 | test.only("",async ({page})=>{
  53 | 
  54 | await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
  55 | await page.locator("[name='username']").fill("Admin")
  56 | await page.locator("[name='password']").fill("admin123")
  57 | await page.locator("[type='submit']").click()
  58 | await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
  59 | await page.locator("//span[text()='PIM']").click()
  60 | await page.waitForTimeout(3000) 
> 61 | await page.locator("//label[text()='Employee Name']/../..//input").fill("Sagar")
     |                                                                    ^ Error: locator.fill: Target page, context or browser has been closed
  62 | await page.locator("[type='submit']").click()
  63 | 
  64 | })
```