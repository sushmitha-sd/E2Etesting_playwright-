import test, { expect } from "playwright/test"; 


test.use({storageState:"utils/TL_login.json"})
test('usestoragestate1',async({page})=>{

    await page.goto("http://leaftaps.com/crmsfa/control/main?externalLoginKey=EL505443924883")
    await page.locator("(//ul[@class='shortcuts']/li/a)[1]").click()

})

test('usestoragestate2',async({page})=>{

    await page.goto("http://leaftaps.com/crmsfa/control/main?externalLoginKey=EL505443924883")
    await page.locator("//li[@class='sectionTabButtonUnselected']//a[text()='Accounts']").click()

})


