// ClassRoom:
// load the url : https://www.amazon.in/
// 1. Locate the search box using attribute based xpath -> Iphone
// ->const a= locator element
// -> await a.fill()
// ->await a.press('Enter')
// 2. Click on storage -> 512 GB and above
// 3. Click on add to cart button
import test from "playwright/test";
test('search Iphone ', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    const search_tab = await page.locator("//input[@id='twotabsearchtextbox']");
    search_tab.fill('Iphone');
    search_tab.press('Enter');
    await page.locator("//span[contains(text(),'512 GB & ')]").click();
    await page.locator("(//button[contains(@name,'.addToCart')])[1]").click();
});
