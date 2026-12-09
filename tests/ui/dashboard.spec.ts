import { test, expect } from '@playwright/test'
import { LoginPage } from '../../src/ui/pages/LoginPage.ts';
import { DashboardPage } from '../../src/ui/pages/DashboardPage.ts';

test("Validate Dashbaord Page", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/Playwright-Web-Elements-Lab');
    await expect(loginPage.isLoginPageVisible).toBeTruthy();
    await loginPage.login(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);
    await expect(page).toHaveURL(/dashboard/);
    const dashboardPage =  new DashboardPage(page);
    await dashboardPage.ValidateDashboardPage();

});

