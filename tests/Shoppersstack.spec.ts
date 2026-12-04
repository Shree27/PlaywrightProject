import { test, expect } from '@playwright/test';

test('Select product and check delivery using PIN code', async ({ page }) => {

    
    await page.goto('https://www.shoppersstack.com/');
    await page.locator("//img[@alt='john jacobs pink cat eye UV protected sunglasses']").click()
    await page.locator("//input[@id='Check Delivery']").fill("123456")

    await page.locator("//button[@id='Check']").waitFor({state:'visible'})

    await page.locator("//button[@id='Check']").click()

});

