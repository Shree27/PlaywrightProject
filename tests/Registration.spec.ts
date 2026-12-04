import {expect,test} from "@playwright/test";
import Register from "../Page/ResgisterPage"
import Data from "../testData/Register.json"
import fs from "fs"
const path="C:/Users/Manish/Desktop/Playwright-Online/testData/Register.json"
let data=JSON.parse(fs.readFileSync(path,'utf-8'))


test.describe("Multiple Registraion",()=>
{
    for(const {testcase,url,firstname} of Data)
    {
    test(`uploadfile ${testcase}`,async({page})=>{
    
        let RP=new Register(page)
    await RP.launchUrl(Data.)
    await RP.enterdetails(Data.firstname,Data.lastname,Data.email)
    await RP.selectGender(Data.gender)
    await RP.enterphonenumber(Data.phonenumber)
    await RP.selectDate(Data.year,Data.month,Data.day)
    await RP.selectSubject(Data.subject)
    await RP.selectHobbies(Data.hobbies)
    await RP.file(Data.file)
    await RP.enterCurrentAddress(Data.currentaddress)
    await RP.selectStateAndCity(Data.state,Data.city)
    await RP.submitForm()
    })

    }

})