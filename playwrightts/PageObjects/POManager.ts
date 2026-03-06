import { Page } from '@playwright/test';
import { LoginPage } from './loginpage';
import { CreateLead } from "./Createlead"
import { ViewLead } from './viewlead';

export class POManager {
    readonly  page: Page;
    readonly  loginPage: LoginPage;
    readonly  createlead : CreateLead;
    readonly  viewlead : ViewLead;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.createlead = new CreateLead(this.page)
        this.viewlead = new ViewLead(this.page)
     
    }

    getLoginPage(): LoginPage 
    {
        return this.loginPage;
    }
    getCreateLeadPage(): CreateLead
    {
        return this.createlead;
    }
    getViewLeadPage(): ViewLead
    {
        return this.viewlead;
    }
  
}

