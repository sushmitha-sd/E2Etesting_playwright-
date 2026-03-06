
// ClassRoom 2:
// https://www.leafground.com/frame.xhtml
// handle frame with FrameLocator and FrameObject for nested frame


import test, { expect } from "playwright/test"; 

test('Register the user',async({page})=>{
   
    page.goto("https://www.leafground.com/frame.xhtml")
  await page.frameLocator("//iframe[@src='page.xhtml']").frameLocator("#frame2").locator("#Click").click()
   await page.frame({url:'https://www.leafground.com/default.xhtml'})?.locator('#click').click()
    //src="default.xhtml"
})



// Dilip
// testleaf.com
// 1:09 PM
// Classroom
// https://www.leafground.com/window.xhtml
// -> click on Open button
// -> switch to child page
// -> Child Page -> Enter Message
// -> close childpage
// -> click on open multiple