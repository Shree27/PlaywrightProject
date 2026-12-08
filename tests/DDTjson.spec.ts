import {test, expect} from "@playwright/test";
import fs from "fs"

// const path="C:/Users/Manish/Desktop/Playwright-Online/testData/singledata.json"
 const path="C:/Users/Manish/Desktop/Playwright-Online/testData/data.json"
// const path="testData/sauceData.json"
let data=JSON.parse(fs.readFileSync(path,'utf-8'))

test("singlesetData", ()=>{

console.log(data.url);
console.log(data.username);
console.log(data.password);
console.log(data.assertion);

})


// test.describe("multipleset",()=>{
// for(const d of data){
// test.only(`multiple set of data ${d.id}`, ()=>{
//     console.log(d.url);
//     console.log(d.username);
//     console.log(d.password);
//     console.log(d.assertion);
//     })
// }

// })

test.describe("saucedemo login with multiple set of data", ()=>{
for(const {id,url,username,password,assertion} of data)
{

    test(`SauceDemo login with multiple set of  Data ${id}`, async({page})=>{

    await page.goto(url)
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click()
    await expect(page).toHaveURL(assertion)
    await page.waitForTimeout(3000)
})
}
})
    
