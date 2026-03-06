import {expect, Page} from '@playwright/test'

export class orderhistroypage{
    private page: Page;
    private CONFIMATION_TEXT
    private order_id
    private orders_link
    private cleanOrderId: string[] | undefined;

    constructor(page: Page){
        this.page = page;
        this.CONFIMATION_TEXT = page.locator("//h1[@class='hero-primary']")
        this.order_id = page.locator(".ng-star-inserted td[class='em-spacer-1']").nth(3)
        this.orders_link = page.locator("button[routerlink='/dashboard/myorders']")
    }

    async OrderhistroyPage(){
       await expect(this.CONFIMATION_TEXT).toHaveText(' Thankyou for the order. ')
        const order_id = await this.order_id.textContent()
        this.cleanOrderId  = order_id?.replace(/\|/g, "").trim().split(" ")
        return this.cleanOrderId
    }
    async searchOrderAndSelect() 
    {
            await  this.orders_link.click();
            await this.page.locator("tbody").waitFor();
            for(let i = 0; i < this.cleanOrderId!.length; i++){
                const id = this.cleanOrderId![i];
                const row =  this.page.locator("tbody tr").filter({ hasText: id})
                await row.getByRole('button' , {name : 'View'}).click();
                break;
            }
    }
    async viewOrdersummary()
    {
        await this.page.waitForSelector("div.col-text.-main");
        const orderIdDetails = (await this.page.locator("div.col-text.-main").textContent())?.trim()
        for (const id of this.cleanOrderId!) {
        expect(orderIdDetails).toContain(id.substring(0, id.length-1));

        }
    }
    
}
 


