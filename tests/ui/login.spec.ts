import { test, expect } from '@playwright/test'
import { LoginPage } from '../../src/ui/pages/LoginPage.ts';

test("Login with valid credentials @smoke @regression", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/Playwright-Web-Elements-Lab');
    await expect(loginPage.isLoginPageVisible).toBeTruthy();
    await loginPage.login(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);
    await expect(page).toHaveURL(/dashboard/);
});

test("Login with invalid credentials @smoke @regression", async ({ page }) => {
    await page.goto('/Playwright-Web-Elements-Lab');
    const loginPage = new LoginPage(page);
    await loginPage.login('Admin', 'ADMIN');
    await expect(loginPage.isErrorMessageVisible).toBeTruthy();
    await loginPage.validateErrorMessage('Incorrect username or password. Please try again.');
    const errorMessage = await loginPage.getErrorMessageText();
    await expect(errorMessage).toBe('Incorrect username or password. Please try again.');
});

test("Login without credentials @regression", async ({ page }) => {
    await page.goto('/Playwright-Web-Elements-Lab');
    const loginPage = new LoginPage(page);
    await loginPage.loginClick();
    await loginPage.validateErrorMessage('Username and password are required.');
});

test("Login without password @regression", async ({ page }) => {
    await page.goto('/Playwright-Web-Elements-Lab');
    const loginPage = new LoginPage(page);
    await loginPage.enterUsername(process.env.TEST_USERNAME!);
    await loginPage.loginClick();
    await loginPage.validateErrorMessage('Password is required.');
});

test("Login without usrname @regression", async ({ page }) => {
    await page.goto('/Playwright-Web-Elements-Lab');
    const loginPage = new LoginPage(page);
    await loginPage.enterPassword(process.env.TEST_PASSWORD!);
    await loginPage.loginClick();
    await loginPage.validateErrorMessage('Username is required.');
});