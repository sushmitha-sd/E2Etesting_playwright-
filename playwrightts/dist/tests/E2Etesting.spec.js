import test, { expect } from "playwright/test";
const { POManager } = require('../PageObjects/POManager');
test('Login the User', async ({ page }) => {
    const username = "sushma24dhana@gmail.com";
    const pwd = "Sushmi@24";
    const product_name = 'ZARA COAT 3';
    const products = await page.locator('.card-body');
    const loginPage = POManager.getLoginPage();
    await loginPage.goTo();
    await page.locator(".card-body b").first().waitFor();
    await page.locator(".card-body").filter({ hasText: 'ZARA COAT 3' }).getByRole("button", { name: ' Add To Cart' }).click();
    // const allproductnames = await page.locator('.card-body b').allTextContents()
    // console.log(allproductnames)
    // const count = await products.count()
    // for(let i =0;i<count; ++i ){
    //     if(await products.nth(i).locator('b').textContent() === product_name)
    //     {
    //         await products.nth(i).locator('text= Add To Cart').click()
    //         break;
    //     }
    // }
    await page.getByRole("listitem").getByRole("button", { name: 'Car' }).click();
    await page.locator('div li').first().waitFor();
    const productVisible = await page.getByText("ZARA COAT 3").isVisible();
    expect(productVisible).toBeTruthy();
    await page.locator('.cart').first().filter({ hasText: 'ZARA COAT 3' }).getByRole("button", { name: 'Buy Now' }).click();
    // const selectedcount = await Products_cart_value.count()
    // for(let j=0; j<selectedcount ; ++j)
    // {
    // if(await Products_cart_value.nth(j).locator("h3:has-text('ZARA COAT 3')").textContent() === product_name)
    // {
    //     Products_cart_value.nth(j).locator('text=Buy Now').click()
    //     break
    // }
    // }
    // const selected_product = Products_cart_value.filter({ hasText: 'ZARA COAT 3' }); 
    // await selected_product.getByRole("button" , {name : 'Buy Now'}).click()
    await page.locator("input[type='text']").nth(1).fill('234');
    await page.locator("//div[.='Name on Card ']/following-sibling::input").fill("Sushmitha Dhanasekaran");
    expect(await page.locator(".user__name.mt-5 label")).toBeVisible();
    await page.getByPlaceholder("Select Country").pressSequentially('ind');
    await page.locator(".ta-item.list-group-item.ng-star-inserted").first().waitFor();
    await page.locator('text= India').last().click();
    await page.locator('text=Place Order ').click();
    expect(await page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    const order_id = await page.locator("label.ng-star-inserted").textContent();
    const cleanOrderId = order_id?.replace(/\|/g, "").trim();
    console.log(cleanOrderId);
    await page.locator("button[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    page.locator("tbody tr").filter({ hasText: cleanOrderId }).locator("button").first().click();
    // const targetRow = rows.filter({ hasText: cleanOrderId! }); 
    // await targetRow.locator("button").first().click();
    await page.waitForSelector("div.col-text.-main");
    const orderIdDetails = (await page.locator("div.col-text.-main").textContent())?.trim();
    expect(orderIdDetails).toBe(cleanOrderId);
});
test.only('calender', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    const date = 24;
    const month = 10;
    const year = 2024;
    const expectedList = [month, date, year];
    await page.locator(".react-date-picker__calendar-button__icon.react-date-picker__button__icon").click();
    await page.locator("//button[@class='react-calendar__navigation__label']").click();
    const select_year_arrow = page.locator(".react-calendar__navigation__prev-button");
    const select_year = page.locator(".react-calendar__navigation__label");
    const yearvalue = await select_year.textContent();
    const current_value = parseInt(yearvalue || "", 10);
    const clickonarrow = current_value - year;
    for (let i = 0; i < clickonarrow; ++i) {
        await select_year_arrow.click();
    }
    await page.locator(".react-calendar__year-view__months__month").nth(month - 1).click();
    await page.locator("//abbr[text()='" + date + "']").click();
    const inputs = page.locator('.react-date-picker__inputGroup__input');
    for (let i = 0; i < expectedList.length; i++) {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(String(expectedList[i]));
    }
});
