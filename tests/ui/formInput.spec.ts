import { test, expect } from '@playwright/test'
import { LoginPage } from '../../src/ui/pages/LoginPage.ts';
import { FormInputPage } from '../../src/ui/pages/FormsInputPage.ts';
import { BasePage } from '../../src/ui/base/BasePage.ts';


test("Validate Form INput Page", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/Playwright-Web-Elements-Lab');
    await expect(loginPage.isLoginPageVisible).toBeTruthy();
    await loginPage.login(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);
    await expect(page).toHaveURL(/dashboard/);
    const formsInputPage =  new FormInputPage(page);
    await formsInputPage.clickFormPageTab();
    await formsInputPage.validateFormFields();
    await formsInputPage.inputData(formsInputPage.userNameInput,"test");
   // await formsInputPage.enterFromData("Satish", "Test1230","test@test.com");
       await expect(formsInputPage.userNameInput).toHaveValue("test");
   
  

});

