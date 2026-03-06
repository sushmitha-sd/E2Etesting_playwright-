import { expect, Locator, Page } from '@playwright/test';

export class CreateLead
{
    
    readonly  page: Page;
    readonly CRM_link: Locator;
    readonly  LEADS_OBJECT ;
    readonly  CREATE_LEAD_SHORTCUT;
    readonly  COMPANY_NAME;
    readonly  LEAD_FIRST_NAME;
    readonly  LEAD_LAST_NAME;
    readonly  SALUTATION;
    readonly  TITLE
    readonly  ANNUAL_REVENUE
    readonly  DEPARTMENT
    readonly  LEAD_PHONE_NUMBER
    readonly  SOURCE_OF_CONFERENCE_DD
    readonly  PREFERRED_CURRANCY
    readonly  CREATE_LEAD_BTN
    
    constructor(page: Page)
    {
        this.page = page;
        this.LEADS_OBJECT = page.locator("//a[@href='/crmsfa/control/leadsMain']")   
        this.CREATE_LEAD_SHORTCUT = page.locator("//a[@href='/crmsfa/control/createLeadForm']")
        this.COMPANY_NAME = page.locator('#createLeadForm_companyName')
        this.LEAD_FIRST_NAME = page.locator("#createLeadForm_firstName")
        this.LEAD_LAST_NAME = page.locator('#createLeadForm_lastName')
        this.SALUTATION = page.locator('#createLeadForm_personalTitle')
        this.TITLE = page.locator('#createLeadForm_generalProfTitle')
        this.ANNUAL_REVENUE =  page.locator('#createLeadForm_annualRevenue')
        this.DEPARTMENT = page.locator("#createLeadForm_departmentName")
        this.LEAD_PHONE_NUMBER =  page.locator("#createLeadForm_primaryPhoneNumber")
        this.SOURCE_OF_CONFERENCE_DD =  page.locator('#createLeadForm_dataSourceId')
        this.PREFERRED_CURRANCY =  page.locator("//select[@name='currencyUomId']")
        this.CREATE_LEAD_BTN = page.locator("input[name='submitButton']")
        this.CRM_link = page.getByText("CRM/SFA");
    }    

    async leadstab()
    {
    await this.CRM_link.click();
    this.LEADS_OBJECT.waitFor()
    await this.LEADS_OBJECT.click() 
    await this.CREATE_LEAD_SHORTCUT.click()
    await this.page.waitForURL('**/createLeadForm');
    }

    async createNewLead(company_name:string,lead_first_name:string,lead_last_name:string,salutation:string,
        title:string,Annual_revenue:string,Deparment:string,Phonenumber:string,conference_source:string,preferred_currency:string) 
    {
    await this.COMPANY_NAME.fill(company_name)
    await this.LEAD_FIRST_NAME.fill(lead_first_name)
    await this.LEAD_LAST_NAME.fill(lead_last_name)
    await this.SALUTATION.fill(salutation)
    await this.TITLE .fill(title)
    await this.ANNUAL_REVENUE.fill(Annual_revenue)
    await  this.DEPARTMENT.fill(Deparment)
    await this.LEAD_PHONE_NUMBER.fill(Phonenumber)
    const dataSourceDropdown = this.SOURCE_OF_CONFERENCE_DD;
    await dataSourceDropdown.selectOption(conference_source);
    console.log(await dataSourceDropdown.inputValue());
    const currencyDropdown = this.PREFERRED_CURRANCY
    const currentValue = await currencyDropdown.innerText()
    if (currentValue === preferred_currency) {
    await expect(currencyDropdown).toHaveValue(preferred_currency.substring(0,3));
    console.log(`Preferred currency is already selected: ${preferred_currency}`);
    } 
    else 
    {
    await currencyDropdown.selectOption(preferred_currency);
    await expect(currencyDropdown).toHaveValue(preferred_currency.substring(0,3));
    console.log(`Selected Preferred currency value is: ${preferred_currency}`);
    }
    await this.CREATE_LEAD_BTN.click()
    
    }
}
