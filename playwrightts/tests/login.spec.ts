import { test } from '@playwright/test';
import { LoginPage } from '../PageObjects/loginpage';
import * as dotenv from 'dotenv';

dotenv.config();

test('Login and save storage state', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goTo();
  await loginPage.validLogin(process.env.TL_Username!, process.env.TL_Password!);

  // Save session
  await page.context().storageState({ path: "utils/TL_login.json" });
});