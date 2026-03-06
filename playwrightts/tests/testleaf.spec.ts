// tests/createLead.spec.ts
import { test } from "@playwright/test";
import { POManager } from '../PageObjects/POManager';
import { parse } from 'csv-parse/sync';
import * as fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const csvFilePath = join(__dirname, '..', 'utils', 'lead.csv');

const readValue: any[] = parse(fs.readFileSync(csvFilePath), {
  columns: true,
  skip_empty_lines: true
});

for (let user of readValue) {
  test(`Create a lead ${user.TestId}`, async ({ page }) => {
    const poManager = new POManager(page);
    await page.goto(process.env.TL_Url!);

    // No need to login again, session is already active
    const createleadpage = poManager.getCreateLeadPage();
    await createleadpage.leadstab();
    await createleadpage.createNewLead(
      user.COMPANY_NAME,
      user.LEAD_FIRST_NAME,
      user.LEAD_LAST_NAME,
      user.SALUTATION,
      user.TITLE,
      user.ANNUAL_REVENUE,
      user.DEPARTMENT,
      user.LEAD_PHONE_NUMBER,
      user.conference_source,
      user.preferred_currency
    );

    const viewleadpage = poManager.getViewLeadPage();
    await viewleadpage.assertAllValues({
      companyName: user.COMPANY_NAME,
      firstName: user.LEAD_FIRST_NAME,
      lastName: user.LEAD_LAST_NAME,
      status: user.STATUS,
      title: user.TITLE,
      department: user.DEPARTMENT,
      preferredCurrency: user.preferred_currency,
      salutation: user.SALUTATION,
      sources: user.conference_source,
      personResponsible: user.personResponsible,
      annualRevenue: user.ANNUAL_REVENUE
    });
    await viewleadpage.ContactInformation({
      phonenumber: user.LEAD_PHONE_NUMBER });
  });
}




