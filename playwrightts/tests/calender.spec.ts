import test, { expect } from "@playwright/test"

test('calender',async({page})=>{
    
await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers')

const date = 24
const month = 10
const year = 2024
const expectedList = [month,date,year];

await page.locator(".react-date-picker__calendar-button__icon.react-date-picker__button__icon").click()
await page.locator("//button[@class='react-calendar__navigation__label']").click()

const select_year_arrow =  page.locator(".react-calendar__navigation__prev-button");
const select_year = page.locator(".react-calendar__navigation__label");

const yearvalue = await select_year.textContent()
const current_value = parseInt(yearvalue || "",10)

const clickonarrow = current_value - year

for(let i=0 ; i<clickonarrow ; ++i)
{
   await select_year_arrow.click()
}

await page.locator(".react-calendar__year-view__months__month").nth(month-1).click()
await page.locator("//abbr[text()='"+date+"']").click();

 const inputs =  page.locator('.react-date-picker__inputGroup__input')
 
    for(let i =0; i<expectedList.length;i++)
    {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(String(expectedList[i]))

    }
})