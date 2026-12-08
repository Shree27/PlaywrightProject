import {Page, Locator } from "@playwright/test";

class Register{

Page: Page;
FirstName: Locator;
LastName: Locator;
Email: Locator;
MaleRadio:Locator;
FemaleRadio: Locator;
OtherRadio:Locator;
Mobile: Locator;
Dob: Locator;
Year: Locator;
Month: Locator;
Date: Locator;
Subject: Locator;
SportCB: Locator;
ReadingCB: Locator;
Music: Locator;
UploadFile: Locator;
CurrentAddress: Locator;
State: Locator;
City: Locator;
Submit: Locator;

constructor(page:Page)
{
    this.Page=page
    this.FirstName=page.locator("#firstName")
    this.LastName=page.locator("#lastName")
    this.Email=page.locator("#userEmail")
    this.MaleRadio=page.locator("#gender-radio-1")
    this.FemaleRadio= page.locator("#gender-radio-2")
    this.OtherRadio=page.locator("#gender-radio-3")
    this.Mobile=page.locator("#userNumber")
    this.Dob=page.locator("#dateOfBirthInput")
    this.Year=page.locator(".react-datepicker__year-select")
    this.Month=page.locator(".react-datepicker__month-select")
    this.Date=page.locator(".react-datepicker__day")
    this.Subject=page.locator("#subjectsInput")
    this.SportCB=page.locator("#hobbies-checkbox-1")
    this.ReadingCB=page.locator("#hobbies-checkbox-2")
    this.Music=page.locator("#hobbies-checkbox-3")
    this.UploadFile=page.locator("#uploadPicture")
    this.CurrentAddress=page.locator("#currentAddress")
    this.State=page.locator("#state")
    this.City=page.locator("#city")
    this.Submit=page.locator("#submit")
}

    async launchUrl(url:string)
    {
        await this.Page.goto(url)
    }

    async enterdetails(firstname:string,lastname:string,email:string)
    {
        await this.FirstName.fill(firstname);
        await this.LastName.fill(lastname);
        await this.Email.fill(email)
    }

    async selectGender(gender:string)
    {
        if(gender==="Male")
        {
            await this.MaleRadio.click()
        }
        else if(gender==="Female")
        {
            await this.FemaleRadio.click()
        }
        else if(gender==="Others")
        {
            await this.OtherRadio.click()
        }
    }

    async enterphonenumber(phonenumber:string)
    {
        await this.Mobile.fill(phonenumber)
    }

    async selectDate(Year:string,month:string,day:string){
        await this.Dob.click()
        await this.Year.selectOption({label:Year})
        await this.Month.selectOption({label:month})
        await this.Date.first().click()
    }

    async selectSubject(Subject:string){
        await this.Subject.fill(Subject)
        await this.Page.keyboard.press("Enter")
    }

    async selectHobbies(hobbies:string){
        for (const hobby of hobbies)
        {
            if(hobby==="Sports")
            { await this.SportCB.click() }
            else if(hobby==="Reading")
            { await this.ReadingCB.click() }
            else if(hobby==="Music")
            { await this.Music.click() }
        }

    }

        async file(file:string){
            await this.UploadFile.setInputFiles(file)
        }

        async enterCurrentAddress(address:string){

            await this.CurrentAddress.fill(address)
        }

        async selectStateAndCity(state:string,city:string){

            await this.State.click()
            await this.Page.getByText(state).click()
            await this.City.click()
            await this.Page.getByText(city).click()
        }

        async submitForm()
        {
            await this.Submit.click()
        }

}
export default Register