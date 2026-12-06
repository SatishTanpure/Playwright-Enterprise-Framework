import { Page, Locator } from '@playwright/test'
import { BasePage } from '../base/BasePage.ts'

export class DashboardPage extends BasePage {

    readonly dashboardPage: Locator;
    readonly pageHeader: Locator;
    readonly sideMenu: Locator;
    readonly aboutUserLink: Locator;
    readonly aboutPopup: Locator;
    readonly aboutHeading: Locator;

    constructor(page: Page) {
        super(page);

        this.dashboardPage = page.locator('.');
        this.pageHeader = page.getByRole('heading', { name: 'Welcome to your practice lab' });
        this.userProfile = page.locator('.oxd-userdropdown-tab');
        this.aboutUserLink = page.getByRole('menuitem', { name: 'About' });
        this.sideMenu = page.locator('.oxd-sidepanel');
        this.aboutPopup = page.locator('.oxd-dialog-sheet');
        this.aboutHeading = this.aboutPopup.getByRole('heading', {name: 'About'});
    }

    async openUserProfile(): Promise<void> {
        await this.userProfile.click();
    }

    async clickAboutUser(): Promise<void> {
        await this.aboutUserLink.click();
    }

    async closeAboutPopup(): Promise<void> {
    await this.page.getByRole('button', { name: 'Close' }).click();
}
}