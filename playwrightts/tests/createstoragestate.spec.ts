
import test, { expect } from "playwright/test"; 

test('createstoragestate',async({page})=>{

    await page.goto("http://leaftaps.com/opentaps/control/main")
    await page.locator("#username").fill("demosalesmanager")
    await page.locator("#password").fill("crmsfa")
    await page.locator(".decorativeSubmit").click()
    await page.locator("//div[@id='label']/a").click()

    //storagestate -> storage file in json fromat

    await page.context().storageState({path : "utils/TL_login.json"})
    
})