import { Page } from '@playwright/test';

export class LoginPage
{
    private page: Page;
    private USER_NAME;
    private PASSWORD;
    private LOGIN_BUTTON;
    

    constructor(page: Page)

    {
        this.page = page;
       this.USER_NAME = page.getByRole('textbox', { name : 'email@example.com'});
        this.PASSWORD = page.getByRole('textbox', { name : 'enter your passsword'});
        this.LOGIN_BUTTON = page.getByRole('button',{ name : 'login'});
    }

    async goTo()
    {
      await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login')   
    }
    async validLogin(username: string, pwd: string) {
        await this.USER_NAME.fill(username);
        await this.PASSWORD.fill(pwd);
        await this.LOGIN_BUTTON.click();
        await this.page.waitForLoadState('networkidle');
    }

}




