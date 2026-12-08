import test, { Locator } from "@playwright/test";

test("Standared DropDown", async ({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
let country= page.locator("#select3");
let state= page.locator("#select5");
let city = page.locator("//label[text()='city']/..//select")
await page.waitForTimeout(3000)
//by using value
// await country.selectOption({value:'India'})
// await page.waitForTimeout(3000)

 //by using label
// await state.selectOption({label:'Kerala'})
// await page.waitForTimeout(3000)

 //by usingindexing
// await city.selectOption({index:1})
// await page.waitForTimeout(3000)

//to fetch all option
// const alloptions:string[]= await country.allTextContents()
// console.log(alloptions);

 //to fetch the value which is select currently
// console.log(await country.inputValue());

// //to fetch only the option
// let option= await page.locator("#select3 option[value='Germany']").textContent()
// console.log(option);

})

test("Custom dropdown", async ({page})=>{
await page.goto("https://demoqa.com/select-menu")
await page.locator("#selectOne").click()

//select the required option
await page.getByText("Mr." ,{exact:true}).click()
await page.waitForTimeout(3000)
})


test("MultiSelect Dropdown", async ({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
let multiselect =  page.locator("#select-multiple-native")

//by value
await multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
    {value:'Mens Casual Premium Slim Fit T-Shirts '},
    {value:'Mens Cotton Jacket'}])
     await page.waitForTimeout(2000)

//     await page.locator("//button[text()='Add']").click()
//     await page.waitForTimeout(2000)

//by lable
// await multiselect.selectOption([{label:'Fjallraven - Foldsac...'},
//     {label:'Mens Casual Premium ...'},
//     {label:'Mens Cotton Jacket...'}])

//     await page.locator("//button[text()='Add']").click()
//     await page.waitForTimeout(2000)

//by index
// await multiselect.selectOption([{index:0},
//     {index:1},
//     {index:2}])

//     await page.locator("//button[text()='Add']").click()
//     await page.waitForTimeout(2000)

    //deselect
    await multiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'},
    {value:'Mens Casual Premium Slim Fit T-Shirts '}])

   
    await page.waitForTimeout(2000)

    await multiselect.selectOption([])
     await page.waitForTimeout(2000)
})


test.only("Autosuggesion", async ({page})=>{
await page.goto('https://www.amazon.in/')

    await page.locator('#twotabsearchtextbox').fill('shoes');
    await page.waitForTimeout(2000);

    // Get all suggestions
    let suggestions:Locator[] = await page.locator('.s-suggestion').all();
    console.log("Total suggestions: " + suggestions.length);

    // Advanced for loop
    for (let allsuggestion of suggestions) {

        let text = await allsuggestion.textContent();

        console.log("allsuggestion: " + text);

        if (text?.includes('shoes for men')) {
            await allsuggestion.click({force:true});
            console.log("Selected: " + text);
            break;
        }
    }

    await page.waitForTimeout(3000);
})
