import test from "@playwright/test";
import excel from "exceljs"
import path from "path"

// test("read single data", async ()=>{
// let book= new excel.Workbook()
// await book.xlsx.readFile(path.join(__dirname,"../testData/RegisterData.xlsx"))
// let sheet=book.getWorksheet("Register")
// let Url=sheet!.getRow(2).getCell(1).toString()
// let Username= sheet!.getRow(2).getCell(2).toString()
// let password= sheet!.getRow(2).getCell(3).toString()

// let sno =sheet!.getRow(2).getCell(2).toString()
// let firstname= sheet!.getRow(2).getCell(3).toString()
// let lastname= sheet!.getRow(2).getCell(6).toString()
// console.log(sno);
// console.log(firstname);
// console.log(lastname);
// })



// test.describe("print multiple data from excel", ()=>{
// const rowcount=6
// for(let row=2; row<=rowcount; row++)
// {
//     test(`multiple data ${row}`, async()=>{

//         let book =new excel.Workbook()
//         await book.xlsx.readFile(path.join(__dirname,"../testData/RegisterData.xlsx"))
//         let sheet=book.getWorksheet("Register")
//         for(let column=1; column<=sheet!.actualColumnCount; column++)
//         {
//             let data=sheet!.getRow(row).getCell(column).toString()
//             console.log(data);          

//         }
//     })
// }

// })

// test("read single data", async ({page})=>{
// let book= new excel.Workbook()
// await book.xlsx.readFile(path.join(__dirname,"../testData/RegisterData.xlsx"))
// let sheet=book.getWorksheet("Register")
// let Url=sheet!.getRow(2).getCell(1).toString()
// let Username= sheet!.getRow(2).getCell(2).toString()
// let password= sheet!.getRow(2).getCell(3).toString()

//     await page.goto(Url)
//     await page.locator("#user-name").fill(Username)
//     await page.locator("#password").fill(password)
//     await page.locator("#login-button").click()
//     // await expect(page).toHaveURL(assertion)
//     await page.waitForTimeout(3000)
// })


test.describe("print multiple data from excel", ()=>{
const rowcount=4
for(let row=2; row<=rowcount; row++)
{
    test(`multiple data ${row}`, async({page})=>{

        let book =new excel.Workbook()
        await book.xlsx.readFile(path.join(__dirname,"../testData/RegisterData.xlsx"))
        let sheet=book.getWorksheet("Register")
         
            let url= sheet!.getRow(2).getCell(1).toString();
            let username = sheet!.getRow(2).getCell(2).toString();
            let password = sheet!.getRow(2).getCell(3).toString();

            await page.goto(url);

            await page.locator("#user-name").fill(username);

            await page.locator("#password").fill(password);

            await page.locator("#login-button").click();
            await page.waitForTimeout(3000)
            
    })

}
})


