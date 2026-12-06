import { test, expect } from '@playwright/test'
import { LoginPage } from '../../src/ui/pages/LoginPage.ts';
import { DashboardPage } from '../../src/ui/pages/DashboardPage.ts';

test("Validate User Profile", async ({ page }) => {
    await page.goto('/web/index.php/auth/login');
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    await loginPage.login(process.env.ORANGEHRM_USERNAME!, process.env.ORANGEHRM_PASSWORD!);
    await expect(page).toHaveURL(/dashboard/);
    await dashboardPage.openUserProfile();
});



test("Validate User Profile And About PopUp", async ({ page }) => {
    await page.goto('/web/index.php/auth/login');
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    await loginPage.login(process.env.ORANGEHRM_USERNAME!, process.env.ORANGEHRM_PASSWORD!);
    await expect(page).toHaveURL(/dashboard/);
    await dashboardPage.openUserProfile();
    await dashboardPage.clickAboutUser();

    await expect(dashboardPage.aboutPopup).toBeVisible();
    await expect(dashboardPage.aboutHeading).toBeVisible();
    await expect(dashboardPage.aboutPopup).toContainText('OrangeHRM');
    await dashboardPage.closeAboutPopup();
    await expect(dashboardPage.aboutPopup).toBeHidden();

});