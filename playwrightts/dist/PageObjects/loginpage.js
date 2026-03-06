class LoginPage {
    constructor(page) {
        this.page = page;
        this.USER_NAME = page.getByRole('textbox', { name: 'email@example.com' });
        this.PASSWORD = page.getByRole('textbox', { name: 'enter your passsword' });
        this.LOGIN_BUTTON = page.getByRole('button', { name: 'login' });
    }
    async goto() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }
    async login_user(userna, pwd) {
        await this.USER_NAME.fill(userna);
        await this.PASSWORD.fill(pwd);
        await this.LOGIN_BUTTON.click();
        await this.page.waitForLoadState('networkidle');
    }
}
module.exports = { LoginPage };
export {};
