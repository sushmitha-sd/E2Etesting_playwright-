import test, { expect } from "playwright/test";
test('using Page Fixture', async ({ page }) => {
    // 1. Navigate to the URL: http://leaftaps.com/opentaps/control/main
    await page.goto('http://leaftaps.com/opentaps/control/main');
    const browser_title = await page.title();
    console.log(`The page is ${browser_title}`);
    // 2. Enter the username as Demosalesmanager
    await page.locator('input.inputLogin').first().fill('Demosalesmanager');
    // 3. Enter the password as crmsfa
    await page.locator('#password').fill('crmsfa');
    // 4. Click the Login button
    await page.locator('.decorativeSubmit').click();
    // 5. Click CRM/SFA
    console.log(await page.locator(`text='CRM/SFA'`).textContent());
    await page.locator(`text='CRM/SFA'`).click();
    // 6. Click Leads
    await page.locator(`text='Leads'`).click();
    // 7. Click Create Lead
    await page.locator(`text='Create Lead'`).nth(0).click();
    // 8. Fill the Company Name
    await page.locator("#createLeadForm_companyName").fill("CTS");
    // 9. Fill the First Name
    await page.locator("#createLeadForm_firstName").fill("Harry");
    // 10. Fill the Last Name
    await page.locator("#createLeadForm_lastName").fill("Potter");
    // 11. Fill the Salutation
    await page.locator("#createLeadForm_personalTitle").fill("Mr");
    // 12. Fill the Title
    await page.locator("#createLeadForm_generalProfTitle").fill("Scripting playwright");
    // 13. Fill the Annual Revenue
    await page.locator("#createLeadForm_annualRevenue").fill("12342");
    // 14. Fill the Department
    await page.locator("#createLeadForm_departmentName").fill("IT");
    // 15. Fill the Phone Number
    await page.locator("#createLeadForm_primaryPhoneNumber").fill("8974534534");
    // 16. select the source as conference
    const dd_source_value = await page.selectOption("select[name='dataSourceId']", { value: 'LEAD_CONFERENCE' });
    console.log(dd_source_value);
    // 17. check Preferred Currency already selected as USD - American Dollar
    const dropdown = page.locator("select[id='createLeadForm_currencyUomId']");
    await expect(dropdown).toHaveValue("USD");
    // 1. Click Create Lead button
    await page.locator("input.smallSubmit").click();
    await page.waitForTimeout(4000);
});
