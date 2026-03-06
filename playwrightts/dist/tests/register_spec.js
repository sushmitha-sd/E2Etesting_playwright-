import test from "playwright/test";
test('Register the user', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByText('Register here', { exact: true }).click();
    await page.getByPlaceholder("First Name").fill('sushmi24');
    await page.getByPlaceholder("Last Name").fill('dhana');
    await page.getByRole('textbox', { name: 'Email' }).fill('sushma24dhana@gmail.com');
    await page.getByRole('textbox', { name: 'enter your number' }).fill('9842705777');
    await page.selectOption("//select[contains(@class,'custom-select')]", { label: 'Engineer' });
    await page.getByRole('radio', { name: 'Female' }).click();
    await page.getByRole('textbox', { name: 'Passsword' }).fill('Sushmi@24');
    await page.getByPlaceholder('Confirm Passsword').fill('Sushmi@24');
    await page.locator("input[type='checkbox']").click();
    await page.getByRole('button', { name: 'Register' }).click();
});
