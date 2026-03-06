import {expect, Page} from '@playwright/test'

export class PaymentPage{
    private page: Page;
    private CVVCODE_VALUE
    private NAMEONCARD
    private EMAIL_ID_VISIBLE
    private SELECT_COUNTRY_DD
    private SELECT_COUNTRY_LIST
    private SELECTED_COUNTRY
    private PLACE_ORDER_BTN

    constructor(page: Page){
            this.page = page
            this.CVVCODE_VALUE =page.locator("input[type='text']").nth(1)
            this.NAMEONCARD = page.locator("//div[.='Name on Card ']/following-sibling::input")
            this.EMAIL_ID_VISIBLE = page.locator("label[type='text']")
            this.SELECT_COUNTRY_DD = page.getByPlaceholder("Select Country")
            this.SELECT_COUNTRY_LIST = page.locator(".ta-item.list-group-item.ng-star-inserted").first()
            this.SELECTED_COUNTRY = page.locator('text= India').last()
            this.PLACE_ORDER_BTN = page.locator('text=Place Order ')
    }
    async personalInfo(cvvcode:string , name:string ){
            await this.CVVCODE_VALUE.fill(cvvcode)
            await this.NAMEONCARD .fill(name)
    }
    async shippingInfo(country:string){
            expect(await this.EMAIL_ID_VISIBLE).toBeVisible()
             await this.SELECT_COUNTRY_DD.pressSequentially(country)
             await this.SELECT_COUNTRY_LIST.waitFor()
             await this.SELECTED_COUNTRY.click()
             await this.PLACE_ORDER_BTN.click()
    }

}





















