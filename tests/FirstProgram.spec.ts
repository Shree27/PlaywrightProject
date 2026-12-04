import{test,expect} from "@playwright/test"

test("verify the titleof page", async({page})=>{
    await page.waitForTimeout(5000);
    await page.goto("https://www.instagram.com/")
    await expect(page).toHaveTitle("Instagram")
    let titleofpage:string=await page.title()
    console.log(titleofpage)
})


