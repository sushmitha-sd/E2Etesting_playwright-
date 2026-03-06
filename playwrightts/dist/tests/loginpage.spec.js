import test from "playwright/test";
test('using Page Fixture', async ({ page }) => {
    await page.goto('https://login.salesforce.com/?locale=in');
    await page.locator('.input.r4.wide.mb16.mt8.username').fill('dilipkumar.rajendran@testleaf.com');
    await page.locator('#password').fill('TestLeaf@2025');
    await page.waitForTimeout(5000);
    await page.locator('.button.r4.wide.primary').first().click();
    await page.waitForTimeout(12000);
    const browser_title = await page.title();
    console.log(browser_title);
    await page.locator("button[class = 'slds-button slds-context-bar__button slds-icon-waffle_container slds-show']").click();
    await page.waitForTimeout(5000);
});
