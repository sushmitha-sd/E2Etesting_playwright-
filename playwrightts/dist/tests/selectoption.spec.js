import test from "playwright/test";
test('using Page Fixture', async ({ page }) => {
    await page.goto('https://www.telerik.com/contact');
    await page.selectOption("select[name='DropdownListFieldController_0']", { index: 3 });
    await page.selectOption("select[name='DropdownListFieldController']", { value: 'Kendo UI for Angular' });
    await page.selectOption("select[class='js-country-field']", { label: 'Bahamas' });
});
