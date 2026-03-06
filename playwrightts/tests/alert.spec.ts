// page.on
//   url :https://www.leafground.com/alert.xhtml


//   get the type and message
   
//   click on Show button in confirm alert
//   accept


//   click on Show button in prompt alert
//   accept("Dilip")


import test, { expect } from "playwright/test"; 

test('Register the user',async({page})=>{
    page.on("dialog",dialog=>{
        const type = dialog.type()
        console.log(type)

        const message = dialog.message()
        console.log(message)

        if(type==='confirm' && message==='Did you call me?'){
        dialog.accept()
       }else if(type==='prompt'){
        dialog.accept("Sushmithadhanasekaran")
       }
    })
    await page.goto("https://www.leafground.com/alert.xhtml")
    await page.locator("//h5[text()=' Alert (Prompt Dialog)']/following-sibling::button/span[2]").click()
    console.log(await page.locator("//span[@id='confirm_result']").textContent())
    await page.locator("//h5[text()=' Alert (Confirm Dialog)']/following-sibling::button/span[2]").click()
    console.log(await page.locator('#result').textContent())
})
