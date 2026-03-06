import { Page, Locator } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config({path:`./utils/Testleaf.env`})

export class LoginPage {
  readonly page: Page;
  readonly USER_NAME: Locator;
  readonly PASSWORD: Locator;
  readonly LOGIN_BUTTON: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.USER_NAME = page.getByRole('textbox', { name: 'username' });
    this.PASSWORD = page.getByRole('textbox', { name: 'password' });
    this.LOGIN_BUTTON = page.locator("//input[@class='decorativeSubmit']");
    
  }

  async goTo() {
    await this.page.goto(process.env.TL_Url!);
    const title = await this.page.title();
    console.log(`The testleaf page title is ${title}`);
  }

  async validLogin(username?: string, pwd?: string) {
    await this.USER_NAME.fill(username ?? process.env.TL_Username!);
    await this.PASSWORD.fill(pwd ?? process.env.TL_Password!);
    await this.LOGIN_BUTTON.click();
    await this.page.waitForLoadState('load');
    
    
  }
}




