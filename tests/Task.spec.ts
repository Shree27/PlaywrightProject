import { test, expect } from '@playwright/test';

//testcase1
test('Verify product added to cart popup', async ({ page }) => {

  // 1. Open the website https://automationexercise.com/products
  await page.goto('https://automationexercise.com/products');

  // 2. Hover over the first product
  let firstProduct = page.locator('.product-image-wrapper').first();
  await firstProduct.hover();

  await page.waitForTimeout(3000)

  // 3. Click the “Add to cart” button that appears in the overlay
  await firstProduct.locator("//p[text()='Blue Top']/..//a").first().click()

  await page.waitForTimeout(3000)

  // 4. WAIT until the popup is visible
  let popup = page.locator('#cartModal');
  await expect(popup).toBeVisible();

await page.waitForTimeout(3000)

  // 5. Assertion: the popup text is “Your product has been added to cart.”
  await expect(popup).toContainText('Your product has been added to cart.');

});

//testcase2
test.only('Select February 3 as departure date', async ({ page }) => {

  // 1. Open the website
  await page.goto('https://www.easemytrip.com');

  // 2. Click on the Departure date field
  let departureDate = page.locator("//div[text()='Departure Date']");
  await departureDate.click();

  // 3. Wait until the calendar is visible
  let calendar = page.locator('#ui-datepicker-div');
  await expect(calendar).toBeVisible();
  await page.waitForTimeout(5000)

  let targetMonth:string= "February 2027"
  let targetDate:number=3

  while(true)
  {
    let currentMonth = await page.locator("//div[contains(@class,'month')]//span").innerText()
      currentMonth.trim().toUpperCase();

      if(currentMonth===targetMonth)
      {
        break;
      }
      // Click next month arrow
      await page.locator("#Nxtbtn").click()
      await page.waitForTimeout(5000)
  }


  // 4. Click on February 3
  await page.locator("//div[text()=' February 2027 ']/..//span[text()='+targetDate+']").click()

});

//testcase3
test('Search Playwright using Google suggestions', async ({ page }) => {

  // 1. Open Google
  await page.goto('https://www.google.com/');

  // 2. Locate search textfield and enter "play"
  await page.locator("#ti6dpd").fill("play")
  await page.waitForTimeout(3000)
 

  // 3. Wait for suggestions and click "playwright"
  let suggestion = page.getByRole('option', { name: 'playwright'});
  await expect(suggestion).toBeVisible();
  await suggestion.click();

  // 4. Assertion: URL contains playwright
  await expect(page).toHaveURL(/playwright/);

});

//testcase4
test('OrangeHRM - Create and Search Employee', async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@name='username']").fill("Admin")
await page.locator("//input[@name='password']").fill("admin123")
await page.locator("//button[@type='submit']").click()

await expect(page).toHaveURL(/dashboard/);

await page.locator("//span[text()='PIM']").click()
await page.locator("//a[text()='Add Employee']").click()

await page.locator("//input[@name='firstName']").fill("Bhagyashri")
await page.locator("//input[@name='lastName']").fill("Sagar")
await page.locator("//label[text()='Employee Id']/../..//input").fill("125693")

await page.waitForTimeout(5000)
await page.locator("//button[@type='submit']").click()
await expect(page).toHaveURL(/viewPersonalDetails/);

await page.locator("//a[text()='Employee List']").click()

await page.waitForTimeout(5000)
await page.locator("//input[@placeholder='Type for hints...']").first().fill("Bhagyashri")
 await page.getByRole('button', { name: 'Search' }).click();

  let resultsTable = page.locator('.oxd-table');
  await expect(resultsTable).toContainText(/Bhagyashri/);

  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  await expect(page).toHaveURL(/login/);
})



