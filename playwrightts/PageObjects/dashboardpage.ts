import { Locator, Page } from '@playwright/test';

export class DashboardPage
{
        private page: Page;
        private LISTOFPRODUCTS: Locator;
        private PRODUCT: Locator;
      
    
    constructor(page: Page)
    {
         this.page = page;
         this.LISTOFPRODUCTS = page.locator(".card-body b")
         this.PRODUCT = page.locator(".card-body")
    }

    async dashboard(productName: string)
    {
        await this.LISTOFPRODUCTS.first().waitFor();
        await this.PRODUCT.filter({hasText : productName}).getByRole("button" ,{name : ' Add To Cart'}).click() 
        await this.page.getByRole("listitem").getByRole("button",{name : 'Cart'}).click()
    }

}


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

