//spec.ts
import test, { chromium, webkit } from "playwright/test";
test('Launch redbus in Edge', async () => {
    //launch the browser
    //default is headless mode -> no UI will be shown
    const browser = await chromium.launch({ channel: 'msedge', headless: false });
    //open the window -> context
    const context = await browser.newContext();
    //create new page
    const page = await context.newPage();
    //load the url
    await page.goto('https://www.redbus.in/');
    await page.waitForTimeout(5000);
    const get_title = await page.title();
    console.log(get_title);
});
test('Launch flipcart in webkit', async () => {
    //launch the browser
    //default is headless mode -> no UI will be shown
    const webkitBrowser = await webkit.launch({ headless: false });
    //open the window -> context
    const context = await webkitBrowser.newContext();
    //create new page
    const page = await context.newPage();
    //load the url
    await page.goto('https://www.flipkart.com/');
    await page.waitForTimeout(5000);
    const get_title = await page.title();
    console.log(get_title);
});
