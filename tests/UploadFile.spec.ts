import  { test, expect } from "@playwright/test";
import path from "path"
test("Upload File", async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//first approach-1
//single file
// await page.locator("#singleFileInput").setInputFiles("C:/Users/Manish/Desktop/Test/Assertion.pdf")
// await page.locator("//button[text()='Upload Single File']").click()
// await expect(page.locator("#singleFileStatus")).toContainText("Assertion.pdf")
// await page.waitForTimeout(5000)

//multiple file
// await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Manish/Desktop/Test/Assertion.pdf","C:/Users/Manish/Desktop/Test/Xpath.pdf"])
// await page.locator("//button[text()='Upload Multiple Files']").click()
// await expect(page.locator("#multipleFilesStatus")).toHaveText(/Assertion\.pdf[\s\S]*Xpath\.pdf/)
// await page.waitForTimeout(5000)

//----approach-2
//Single File upload
// await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../UploadFile/Shree.txt")])
// await page.locator("//button[text()='Upload Single File']").click()
// await expect(page.locator("#singleFileStatus")).toContainText("Shree.txt")
// await page.waitForTimeout(5000)

//multiple file
// await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../UploadFile/Shree.txt"),
//     path.join(__dirname,"../UploadFile/Manish.txt")])
// await page.locator("//button[text()='Upload Multiple Files']").click()
// await expect(page.locator("#multipleFilesStatus")).toHaveText(/Shree\.txt[\s\S]*Manish\.txt/)
// await page.waitForTimeout(5000)

})

