import { Page } from '@playwright/test';
import { LoginPage } from './loginpage';
import { DashboardPage } from './dashboardpage';
import {orderPage} from './orderspage';
import {PaymentPage} from './PaymentPage';
import {orderhistroypage} from './orderhistorypage'


export class POManager {
    private page: Page;
    private loginPage: LoginPage;
    private dashboardPage: DashboardPage;
    private orderedPage : orderPage;
    private paymentPage : PaymentPage;
    private orderhistroypage :  orderhistroypage

    constructor(page: Page,productName: string) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page)
        this.orderedPage = new orderPage(this.page, productName)
        this.paymentPage = new PaymentPage(this.page)
        this.orderhistroypage = new orderhistroypage(this.page)
    }

    getLoginPage(): LoginPage 
    {
        return this.loginPage;
    }
    getDashboardPage(): DashboardPage
    {
        return this.dashboardPage;
    }
    getOrderedPage(): orderPage
    {
        return this.orderedPage
    }
    getPaymentPage() : PaymentPage
    {
        return this.paymentPage
    }
    getorderhistroydetailspage() : orderhistroypage
    {
        return this.orderhistroypage
    }
}

