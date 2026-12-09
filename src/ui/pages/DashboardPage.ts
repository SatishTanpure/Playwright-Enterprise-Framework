import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from '../base/BasePage.ts'

export class DashboardPage extends BasePage {

    readonly dashboardButton: Locator;
    readonly welcomeMessage: Locator;
    readonly cardsWidget: Locator;

    constructor(page: Page) {
        super(page);
        this.dashboardButton = page.getByRole("button", { name: "Dashboard" })
        this.welcomeMessage = page.getByRole("heading", { name: "Welcome to your practice lab" })
        this.cardsWidget = page.locator("div.stat-card");
    }

        async ValidateDashboardPage(){
              await expect(this.dashboardButton).toBeVisible();
              await expect(this.welcomeMessage).toHaveText('Welcome to your practice lab');
              await expect(this.cardsWidget).toHaveCount(3);
        }
   
}
