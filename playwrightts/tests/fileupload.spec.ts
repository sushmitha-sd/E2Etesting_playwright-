// 1)Breakout activity upload file :
// ==================================
// Url :https://www.file.io/

// *<input id="select-files-input" type="file" multiple="" class="css-3fyy40">
// *type="file" ----> Then we can upload the file using setInputFiles()
// id="select-files-input"

import path from "path";
import test from "playwright/test"; 

// test('fileupload',async({page})=>{

// page.goto(`https://www.file.io/`)
// const choose = page.locator(`//input[@id='select-files-input']`)
// const filepath = path.resolve('uploadfile/python selenium certificate.jpg')


// await choose.setInputFiles(filepath)
// page.waitForTimeout(10000)

// })

test("upload file using Input Tag", async({page})=>{

    await page.goto(`https://leafground.com/file.xhtml`)
    // step 1 : Inspect the DOM , verify whether the element is located inside
    //          Input tag --> locate the webelement             
    const choose =page.locator(`(//input[@type='file'])[1]`)
    // step 2 : Indentify the File path from the project directory, enclose
    //           filename and filetype
    const filepath = path.resolve('uploadfile/python selenium certificate.jpg')

    // __dirname =C:\SessionProjects\PW_February\uploadfile
    // step 3 : Upload file  into <input type=file> using setInputFiles
    await choose.setInputFiles(filepath)

})