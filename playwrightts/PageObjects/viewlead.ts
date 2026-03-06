import { Page, Locator, expect } from '@playwright/test';
import {highlight} from '../utils/Utilities';

export class ViewLead {
  readonly page: Page;

  // Company section
  readonly companyName: Locator;
  readonly firstName: Locator;
  readonly status: Locator;
  readonly salutation: Locator;
  readonly title: Locator;
  readonly annualRevenue: Locator;
  readonly sources: Locator;
  readonly personResponsible: Locator;

  // Contact section
  readonly lastName: Locator;
  readonly department: Locator;
  readonly preferredCurrency: Locator;

  //contact information
  readonly phonenumber: Locator;

  constructor(page: Page) {
    this.page = page;

    // Left section
    this.companyName = page.locator('#viewLead_companyName_sp');
    this.firstName = page.locator('#viewLead_firstName_sp');
    this.status = page.locator('#viewLead_statusId_sp');
    this.salutation = page.locator('#viewLead_personalTitle_sp');
    this.title = page.locator('#viewLead_generalProfTitle_sp');
    this.annualRevenue = page.locator('#viewLead_annualRevenue_sp');
    this.sources = page.locator('#viewLead_dataSources_sp');
    this.personResponsible = page.locator('#viewResponsibleFor_partyId_sp');

    // Right section
    this.lastName = page.locator('#viewLead_lastName_sp');
    this.department = page.locator('#viewLead_departmentName_sp');
    this.preferredCurrency = page.locator('#viewLead_currencyUomId_sp');

    //contact information 
    this.phonenumber = page.locator(".contactTable td div").nth(1)
  }

  // ✅ One method to assert all values
  async assertAllValues(expected: {
    companyName: string;
    firstName: string;
    lastName: string;
    status: string;
    title: string;
    department: string;
    preferredCurrency: string;
    salutation: string;
    sources: string;
    personResponsible: string;  
    annualRevenue: string;
  }) 
  {
    await highlight(this.companyName);
    const companyNameText = await this.companyName.innerText();
    const actualCompanyName = companyNameText.split(' (')[0].trim();
    await expect(actualCompanyName).toBe(expected.companyName);
    await highlight(this.firstName);
    await expect(this.firstName).toHaveText(expected.firstName);
    await highlight(this.lastName);
    await expect(this.lastName).toHaveText(expected.lastName);
    await highlight(this.status);
    await expect(this.status).toHaveText(expected.status);
    await highlight(this.salutation);
    await expect(this.salutation).toHaveText(expected.salutation);
    await highlight(this.title);
    const formattedTitle = expected.sources.replace("LEAD_","").toLowerCase().replace(/^./, str => str.toUpperCase());
    await highlight(this.sources);
    await expect(this.sources).toContainText(formattedTitle);
    await highlight(this.personResponsible);
    await expect(this.personResponsible).toHaveText(expected.personResponsible);    
    await expect(this.title).toHaveText(expected.title);
    await highlight(this.department);
    await expect(this.department).toHaveText(expected.department);
    await highlight(this.preferredCurrency);
    await expect(this.preferredCurrency).toHaveText(expected.preferredCurrency);
    await highlight(this.annualRevenue);
    let revenueValue = await this.annualRevenue.textContent();
    if (revenueValue !== null) {
      revenueValue = revenueValue.replace(/\.00$/, '');
      revenueValue = revenueValue.replace(/[^0-9]/g, '');
      await expect(revenueValue).toBe(expected.annualRevenue);
    }

  }
  async ContactInformation(expected: { phonenumber: string })
  {
    await highlight(this.phonenumber);
    const phoneNumberText = await this.phonenumber.innerText();
    if (phoneNumberText === null) {
      throw new Error('Phone number element text is null');
    }
    const actualphonenumber = phoneNumberText.split(" ")[1]
    await expect(actualphonenumber).toBe(expected.phonenumber);
  }

}


    

