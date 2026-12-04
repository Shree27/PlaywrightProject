import test, { expect } from "@playwright/test";

test("Single frame", async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    // first way
  let frame1= page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
  await frame1!.locator("[name='mytext1']").fill("hello")
  await page.waitForTimeout(2000)

  //second way 
  let frame2= page.frameLocator("[src='frame_2.html']")
  await frame2.locator("[name='mytext1']").fill("Shree")
  await page.waitForTimeout(2000)

   //3rd way [3rd frame]
  let frame3=page.locator("//frame[@src='frame_3.html']").contentFrame()
  await frame3.locator("[name='mytext1']").fill("Sant")
  await page.waitForTimeout(2000)
})


test("Multiple frame", async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    // first way [first frame]
  let frame1= page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
  await frame1!.locator("[name='mytext1']").fill("hello")
  await page.waitForTimeout(2000)

  //second way [2nd frame]
  let frame2= page.frameLocator("[src='frame_2.html']")
  await frame2.locator("[name='mytext2']").fill("Shree")
  await page.waitForTimeout(2000)

  //3rd way [3rd frame]
  let frame3=page.locator("//frame[@src='frame_3.html']").contentFrame()
  await frame3.locator("[name='mytext3']").fill("Sant")
  await page.waitForTimeout(2000)

    //4th frame
  let frame4=page.locator("//frame[@src='frame_4.html']").contentFrame()
  await frame4.locator("[name='mytext4']").fill("Sant")
  await page.waitForTimeout(2000)


})

test.only("Nested Frame", async ({page})=>{

await page.goto("https://ui.vision/demo/webtest/frames/")
let parentFrame= page.frameLocator("//frame[@src='frame_3.html']")
let childFrame= parentFrame.frameLocator("//iframe")
let radiobutton= childFrame.locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
await radiobutton.check()
await page.waitForTimeout(2000)
await expect(radiobutton).toBeChecked()
})