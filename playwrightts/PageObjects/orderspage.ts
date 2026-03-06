import { expect, Locator, Page } from '@playwright/test';

export class orderPage
{
    private page: Page;
    private PAGELOADING : Locator
    private SELECTED_PROD_AVAILABLE : Locator
    private productName: string;

    
    constructor(page : Page, productName: string){
        this.page = page;
        this.productName = productName;
        this.PAGELOADING = page.locator('div li').first()
        this.SELECTED_PROD_AVAILABLE = page.getByText(this.productName)

    }

    async OrderedPage()
    {
    await  this.PAGELOADING.waitFor()
    const productVisible  = await this.SELECTED_PROD_AVAILABLE.isVisible()
    expect(productVisible ).toBeTruthy()
    await this.page.locator('.cart').first().filter({ hasText: this.productName })
    await this.page.getByRole("button" , {name : 'Checkout'}).click()
    }

}
